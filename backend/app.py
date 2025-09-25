from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

import google.generativeai as genai
from dotenv import load_dotenv
import os


app = Flask(__name__)
CORS(app)

# Load Gemini API key from environment variable or .env file
load_dotenv()
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if not GEMINI_API_KEY:
    raise RuntimeError('GEMINI_API_KEY not set in environment or .env file')
genai.configure(api_key=GEMINI_API_KEY)

# MySQL config (update with your credentials)
DB_CONFIG = {
    'host': 'localhost',
    'user': 'root',
    'password': 'sathya@123',
    'database': 'startup_pitch'
}

def get_db_connection():
    return mysql.connector.connect(**DB_CONFIG)

@app.route('/upload', methods=['POST'])
def upload_pitch():
    file = request.files.get('file')
    if not file:
        return jsonify({'error': 'No file uploaded'}), 400
    content = file.read().decode('utf-8')
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('INSERT INTO pitch_decks (content) VALUES (%s)', (content,))
    conn.commit()
    pitch_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'message': 'Pitch uploaded', 'pitch_id': pitch_id})

@app.route('/generate', methods=['POST'])
def generate_answer():
    data = request.json
    pitch_id = data.get('pitch_id')
    question = data.get('question')
    if not pitch_id or not question:
        return jsonify({'error': 'pitch_id and question required'}), 400
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT content FROM pitch_decks WHERE id = %s', (pitch_id,))
    row = cursor.fetchone()
    if not row:
        cursor.close()
        conn.close()
        return jsonify({'error': 'Pitch not found'}), 404
    pitch_content = row[0]
    # Use Gemini to generate an answer based on the pitch content and question
    prompt = f"Pitch Deck Content:\n{pitch_content}\n\nQuestion: {question}\nAnswer:"
    try:
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content(prompt)
        answer = response.text.strip()
    except Exception as e:
        answer = f"[Gemini API error: {str(e)}]"
    cursor.execute('INSERT INTO qa_history (pitch_id, question, answer) VALUES (%s, %s, %s)', (pitch_id, question, answer))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'answer': answer})

if __name__ == '__main__':
    app.run(debug=True)
