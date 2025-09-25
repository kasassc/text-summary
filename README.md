# Startup Pitch Q&A System

A RAG-based application that allows users to upload startup pitch decks and ask questions about them using AI (Gemini).

## Features

- 📁 **Upload Pitch Decks**: Upload text files containing startup pitch content
- 🤖 **AI-Powered Q&A**: Ask questions about your pitch deck using Gemini AI
- 📊 **Q&A History**: View all previous questions and answers
- 💾 **Database Storage**: All data stored in MySQL database
- 🎨 **Modern UI**: Clean, responsive interface built with React and Material-UI

## Tech Stack

- **Backend**: Python + Flask
- **Database**: MySQL
- **Frontend**: ReactJS + Material-UI
- **AI**: Google Gemini API
- **Styling**: Material-UI components

## Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js 16+
- MySQL 8.0+
- Gemini API key

### Backend Setup

1. **Install Python dependencies:**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=startup_pitch
   FLASK_ENV=development
   FLASK_DEBUG=True
   ```

3. **Set up MySQL database:**
   ```sql
   CREATE DATABASE startup_pitch;
   USE startup_pitch;
   
   CREATE TABLE pitch_decks (
       id INT AUTO_INCREMENT PRIMARY KEY,
       content TEXT NOT NULL,
       uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE qa_history (
       id INT AUTO_INCREMENT PRIMARY KEY,
       pitch_id INT NOT NULL,
       question TEXT NOT NULL,
       answer TEXT NOT NULL,
       asked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       FOREIGN KEY (pitch_id) REFERENCES pitch_decks(id) ON DELETE CASCADE
   );
   ```

4. **Run the backend:**
   ```bash
   python app.py
   ```

### Frontend Setup

1. **Install Node.js dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

## API Endpoints

- `POST /upload` - Upload a pitch deck file
- `POST /generate` - Generate an answer for a question
- `GET /history/<pitch_id>` - Get Q&A history for a pitch
- `GET /pitches` - List all uploaded pitches
- `GET /health` - Health check endpoint

## Usage

1. **Upload a Pitch Deck:**
   - Go to the upload page
   - Select a `.txt` or `.md` file containing your pitch deck
   - Click "Upload Pitch"

2. **Ask Questions:**
   - After uploading, you'll be redirected to the Q&A page
   - Type your question (e.g., "What's the revenue model?")
   - Click "Ask Question" to get an AI-generated answer

3. **View History:**
   - Access the history page to see all previous Q&A sessions
   - Questions and answers are stored permanently in the database

## File Structure

```
text-summary/
├── backend/
│   ├── app.py              # Main Flask application
│   ├── requirements.txt    # Python dependencies
│   └── schema.sql          # Database schema
├── frontend/
│   ├── src/
│   │   ├── App.js          # Main React component
│   │   ├── HomePage.js     # Home page component
│   │   ├── UploadPage.js   # File upload component
│   │   ├── QAPage.js       # Q&A interface
│   │   ├── HistoryPage.js  # History viewer
│   │   └── api.js          # API service
│   ├── package.json        # Node.js dependencies
│   └── public/
├── .env                    # Environment variables
└── README.md              # This file
```

## Testing

You can test the API endpoints using:

- **Browser**: Navigate to `http://localhost:3000` for the frontend
- **Postman**: Test API endpoints at `http://localhost:5000`
- **Health Check**: Visit `http://localhost:5000/health`

## Notes

- Only `.txt` and `.md` files are accepted for upload
- All Q&A sessions are stored in the MySQL database
- The AI uses Gemini Pro model for generating answers
- CORS is enabled for frontend-backend communication

## Troubleshooting

1. **Database Connection Issues:**
   - Verify MySQL is running
   - Check database credentials in `.env`
   - Ensure database and tables exist

2. **Gemini API Issues:**
   - Verify API key is correct
   - Check API quota limits
   - Ensure internet connectivity

3. **Frontend Issues:**
   - Clear browser cache
   - Check console for errors
   - Verify backend is running on port 5000
