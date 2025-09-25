import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Alert,
} from '@mui/material';
import { getPitchHistory } from '../api';

function HistoryPage() {
  const { pitchId } = useParams();
  const navigate = useNavigate();
  const [qaHistory, setQaHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadHistory();
  }, [pitchId]);

  const loadHistory = async () => {
    try {
      const history = await getPitchHistory(pitchId);
      setQaHistory(history);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>
          Loading Q&A history...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Q&A History
        </Typography>
        
        <Typography variant="body1" sx={{ mb: 3, textAlign: 'center' }}>
          Pitch ID: {pitchId}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center', gap: 2 }}>
          <Button
            variant="contained"
            onClick={() => navigate(`/qa/${pitchId}`)}
          >
            Ask New Question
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

        {qaHistory.length === 0 ? (
          <Typography variant="body1" align="center" color="text.secondary">
            No Q&A history found for this pitch.
          </Typography>
        ) : (
          <Box>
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

export default HistoryPage;
