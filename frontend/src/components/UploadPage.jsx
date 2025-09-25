import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Tabs,
  Tab,
  Divider,
} from '@mui/material';
import { uploadPitch } from '../api';

function UploadPage() {
  const [file, setFile] = useState(null);
  const [textContent, setTextContent] = useState('');
  const [activeTab, setActiveTab] = useState(1); // Default to "Paste Text" tab
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setTextContent(''); // Clear text when file is selected
      setError('');
      setSuccess('');
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    // Clear the other input when switching tabs
    if (newValue === 0) {
      setTextContent('');
    } else {
      setFile(null);
    }
    setError('');
    setSuccess('');
  };

  const handleUpload = async () => {
    if (!file && !textContent.trim()) {
      setError('Please select a file or enter text content');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let result;
      if (file) {
        // Upload file
        result = await uploadPitch(file);
      } else {
        // Upload text content as a file
        const textBlob = new Blob([textContent], { type: 'text/plain' });
        const textFile = new File([textBlob], 'pitch-content.txt', { type: 'text/plain' });
        result = await uploadPitch(textFile);
      }
      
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
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Upload Startup Pitch Deck
        </Typography>
        
        <Typography variant="body1" sx={{ mb: 3, textAlign: 'center' }}>
          Upload a text file or paste your startup pitch deck content directly. You can then ask questions about it.
        </Typography>

        <Box sx={{ mb: 3 }}>
          <Tabs 
            value={activeTab} 
            onChange={handleTabChange}
            centered
            sx={{ mb: 2 }}
            variant="fullWidth"
            indicatorColor="primary"
            textColor="primary"
          >
            <Tab label="📁 Upload File" />
            <Tab label="📝 Paste Text" />
          </Tabs>
          
          <Divider />
          
          {activeTab === 0 && (
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Box sx={{ mb: 2 }}>
                  <input
                    accept=".txt,.md"
                    style={{ display: 'none' }}
                    id="file-upload"
                    type="file"
                    onChange={handleFileChange}
                  />
                  <label htmlFor="file-upload">
                    <Button variant="outlined" component="span" fullWidth>
                      Choose File (.txt or .md)
                    </Button>
                  </label>
                </Box>
                
                {file && (
                  <Typography variant="body2" color="text.secondary">
                    Selected: {file.name}
                  </Typography>
                )}
              </CardContent>
            </Card>
          )}
          
          {activeTab === 1 && (
            <Card sx={{ mt: 2, border: '2px solid', borderColor: 'primary.main' }}>
              <CardContent>
                <Typography variant="h6" color="primary" gutterBottom>
                  📝 Paste Your Pitch Deck Content
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={12}
                  label="Paste your pitch deck content here"
                  placeholder="Paste your startup pitch deck content here. You can include sections like:&#10;&#10;• Problem Statement&#10;• Solution&#10;• Market Opportunity&#10;• Business Model&#10;• Team&#10;• Financial Projections&#10;• etc."
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                  sx={{ mb: 2 }}
                  variant="outlined"
                />
                <Typography variant="caption" color="text.secondary">
                  Character count: {textContent.length}
                </Typography>
              </CardContent>
            </Card>
          )}
        </Box>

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
            onClick={handleUpload}
            disabled={(!file && !textContent.trim()) || loading}
            sx={{ minWidth: 120 }}
          >
            {loading ? <CircularProgress size={24} /> : 'Upload Pitch'}
          </Button>
          
          <Button
            variant="outlined"
            onClick={() => navigate('/')}
          >
            Back to Home
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default UploadPage;
