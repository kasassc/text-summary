import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Container, 
  Paper, 
  Button, 
  Card, 
  CardContent,
  Grid,
  TextField,
  Alert
} from '@mui/material';
import { Upload, QuestionAnswer, History } from '@mui/icons-material';
import { uploadPitch } from '../api';

function HomePage() {
  const navigate = useNavigate();
  const [textContent, setTextContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleQuickUpload = async () => {
    if (!textContent.trim()) {
      setError('Please enter some pitch deck content');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const textBlob = new Blob([textContent], { type: 'text/plain' });
      const textFile = new File([textBlob], 'pitch-content.txt', { type: 'text/plain' });
      const result = await uploadPitch(textFile);
      
      setSuccess(`Pitch uploaded successfully! Pitch ID: ${result.pitch_id}`);
      setTimeout(() => {
        navigate(`/qa/${result.pitch_id}`);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload pitch');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom color="primary">
            Startup Pitch Q&A System
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Upload your startup pitch deck and ask questions about it using AI
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Upload sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  Upload Pitch Deck
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Upload a text file containing your startup pitch deck content
                </Typography>
                <Button 
                  variant="contained" 
                  fullWidth
                  onClick={() => navigate('/upload')}
                >
                  Upload Now
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <QuestionAnswer sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  Ask Questions
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Ask questions like "What's the revenue model?" or "What's the team experience?"
                </Typography>
                <Button 
                  variant="outlined" 
                  fullWidth
                  disabled
                >
                  Upload First
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <History sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  View History
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  View all your previous Q&A sessions and answers
                </Typography>
                <Button 
                  variant="outlined" 
                  fullWidth
                  disabled
                >
                  Upload First
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            How it works:
          </Typography>
          <Typography variant="body2" component="div">
            1. <strong>Upload:</strong> Upload a text file containing your startup pitch deck<br/>
            2. <strong>Ask:</strong> Ask questions about your pitch deck content<br/>
            3. <strong>Get Answers:</strong> AI will analyze your content and provide relevant answers<br/>
            4. <strong>Review:</strong> View your Q&A history anytime
          </Typography>
        </Box>

        {/* Quick Text Input Section */}
        <Box sx={{ mt: 4, p: 3, bgcolor: 'primary.50', borderRadius: 2, border: '2px solid', borderColor: 'primary.main' }}>
          <Typography variant="h5" gutterBottom color="primary" align="center">
            🚀 Quick Start - Paste Your Pitch Deck Here
          </Typography>
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
            Or paste your pitch deck content directly below to get started immediately
          </Typography>
          
          <TextField
            fullWidth
            multiline
            rows={8}
            label="Paste your pitch deck content here"
            placeholder="Paste your startup pitch deck content here. You can include sections like:&#10;&#10;• Problem Statement&#10;• Solution&#10;• Market Opportunity&#10;• Business Model&#10;• Team&#10;• Financial Projections&#10;• etc."
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            sx={{ mb: 2 }}
            variant="outlined"
          />
          
          <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
            Character count: {textContent.length}
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button
              variant="contained"
              onClick={handleQuickUpload}
              disabled={!textContent.trim() || loading}
              sx={{ minWidth: 150 }}
            >
              {loading ? 'Uploading...' : 'Upload & Start Q&A'}
            </Button>
            
            <Button
              variant="outlined"
              onClick={() => navigate('/upload')}
            >
              Advanced Upload
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default HomePage;
