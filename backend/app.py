from flask import Flask, request, jsonify
import mysql.connector
from mysql.connector import Error

import google.generativeai as genai
from dotenv import load_dotenv
import os
import traceback


app = Flask(__name__)

# Simple CORS headers
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# Load environment variables
load_dotenv()
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
if not GEMINI_API_KEY:
    raise RuntimeError('GEMINI_API_KEY not set in environment or .env file')
genai.configure(api_key=GEMINI_API_KEY)

# MySQL config from environment variables
DB_CONFIG = {
    'host': os.getenv('MYSQL_HOST', 'localhost'),
    'user': os.getenv('MYSQL_USER', 'root'),
    'password': os.getenv('MYSQL_PASSWORD', 'sathya@123'),
    'database': os.getenv('MYSQL_DB', 'caption_db')
}

def get_db_connection():
    try:
        return mysql.connector.connect(**DB_CONFIG)
    except Error as e:
        print(f"Database connection error: {e}")
        raise

@app.route('/upload', methods=['POST'])
def upload_pitch():
    try:
        file = request.files.get('file')
        if not file:
            return jsonify({'error': 'No file uploaded'}), 400
        
        # Validate file type
        if not file.filename.lower().endswith(('.txt', '.md')):
            return jsonify({'error': 'Only .txt and .md files are allowed'}), 400
        
        content = file.read().decode('utf-8')
        if not content.strip():
            return jsonify({'error': 'File is empty'}), 400
        
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('INSERT INTO pitch_decks (content) VALUES (%s)', (content,))
        conn.commit()
        pitch_id = cursor.lastrowid
        cursor.close()
        conn.close()
        
        return jsonify({'message': 'Pitch uploaded successfully', 'pitch_id': pitch_id})
    
    except Exception as e:
        print(f"Upload error: {e}")
        return jsonify({'error': 'Failed to upload pitch'}), 500

@app.route('/generate', methods=['POST'])
def generate_answer():
    try:
        data = request.json
        pitch_id = data.get('pitch_id')
        question = data.get('question')
        
        if not pitch_id or not question:
            return jsonify({'error': 'pitch_id and question are required'}), 400
        
        if not question.strip():
            return jsonify({'error': 'Question cannot be empty'}), 400
        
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
        prompt = f"""Based on the following startup pitch deck content, please answer the question accurately and concisely.

Pitch Deck Content:
{pitch_content}

Question: {question}

Please provide a clear, specific answer based only on the information provided in the pitch deck:"""
        
        try:
            model = genai.GenerativeModel('gemini-pro')
            response = model.generate_content(prompt)
            answer = response.text.strip()
        except Exception as e:
            print(f"Gemini API error: {e}")
            answer = f"Sorry, I encountered an error while processing your question. Please try again."
        
        # Save Q&A to database
        cursor.execute('INSERT INTO qa_history (pitch_id, question, answer) VALUES (%s, %s, %s)', 
                      (pitch_id, question, answer))
        conn.commit()
        cursor.close()
        conn.close()
        
        return jsonify({'answer': answer})
    
    except Exception as e:
        print(f"Generate answer error: {e}")
        return jsonify({'error': 'Failed to generate answer'}), 500

@app.route('/history/<int:pitch_id>', methods=['GET'])
def get_pitch_history(pitch_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Check if pitch exists
        cursor.execute('SELECT id FROM pitch_decks WHERE id = %s', (pitch_id,))
        if not cursor.fetchone():
            cursor.close()
            conn.close()
            return jsonify({'error': 'Pitch not found'}), 404
        
        # Get Q&A history
        cursor.execute('''
            SELECT question, answer, asked_at 
            FROM qa_history 
            WHERE pitch_id = %s 
            ORDER BY asked_at DESC
        ''', (pitch_id,))
        
        history = []
        for row in cursor.fetchall():
            history.append({
                'question': row[0],
                'answer': row[1],
                'asked_at': row[2].isoformat()
            })
        
        cursor.close()
        conn.close()
        
        return jsonify(history)
    
    except Exception as e:
        print(f"Get history error: {e}")
        return jsonify({'error': 'Failed to retrieve history'}), 500

@app.route('/pitches', methods=['GET'])
def list_pitches():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT id, uploaded_at, 
                   SUBSTRING(content, 1, 200) as preview
            FROM pitch_decks 
            ORDER BY uploaded_at DESC
        ''')
        
        pitches = []
        for row in cursor.fetchall():
            pitches.append({
                'id': row[0],
                'uploaded_at': row[1].isoformat(),
                'preview': row[2] + '...' if len(row[2]) == 200 else row[2]
            })
        
        cursor.close()
        conn.close()
        
        return jsonify(pitches)
    
    except Exception as e:
        print(f"List pitches error: {e}")
        return jsonify({'error': 'Failed to retrieve pitches'}), 500

@app.route('/health', methods=['GET'])
def health_check():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute('SELECT 1')
        cursor.close()
        conn.close()
        return jsonify({'status': 'healthy', 'database': 'connected'})
    except Exception as e:
        return jsonify({'status': 'unhealthy', 'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
