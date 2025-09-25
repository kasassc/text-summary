import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import { generateAnswer, getPitchHistory } from '../api';

function QAPage() {
  const { pitchId } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [qaHistory, setQaHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, [pitchId]);

  const loadHistory = async () => {
    try {
      const history = await getPitchHistory(pitchId);
      setQaHistory(history);
    } catch (err) {
      console.error('Failed to load history:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setError('');

    try {
      const result = await generateAnswer(pitchId, question);
      setQaHistory(prev => [...prev, {
        question: question,
        answer: result.answer,
        asked_at: new Date().toISOString()
      }]);
      setQuestion('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate answer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Ask Questions About Your Pitch
        </Typography>
        
        <Typography variant="body1" sx={{ mb: 3, textAlign: 'center' }}>
          Pitch ID: {pitchId}
        </Typography>

        {/* Question Form */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Ask a question about your pitch deck"
                placeholder="e.g., What's the revenue model? What's the team experience?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                sx={{ mb: 2 }}
              />
              
              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}
              
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={!question.trim() || loading}
                  sx={{ minWidth: 120 }}
                >
                  {loading ? <CircularProgress size={24} /> : 'Ask Question'}
                </Button>
                
                <Button
                  variant="outlined"
                  onClick={() => navigate('/upload')}
                >
                  Upload New Pitch
                </Button>
                
                <Button
                  variant="outlined"
                  onClick={() => navigate('/')}
                >
                  Back to Home
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>

        {/* Q&A History */}
        {qaHistory.length > 0 && (
          <Box>
            <Typography variant="h5" gutterBottom>
              Q&A History
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            {qaHistory.map((qa, index) => (
              <Card key={index} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="subtitle1" color="primary" gutterBottom>
                    <strong>Q:</strong> {qa.question}
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 1 }}>
                    <strong>A:</strong> {qa.answer}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Asked: {new Date(qa.asked_at).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Paper>
    </Container>
  );
}

export default QAPage;
