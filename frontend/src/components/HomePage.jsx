import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Container, 
  Paper, 
  Button, 
  Card, 
  CardContent,
  Grid 
} from '@mui/material';
import { Upload, QuestionAnswer, History } from '@mui/icons-material';

function HomePage() {
  const navigate = useNavigate();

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
      </Paper>
    </Container>
  );
}

export default HomePage;
