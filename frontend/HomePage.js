import React from 'react';
import { Box, Typography, Container } from '@mui/material';

function HomePage() {
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome to the Startup Pitch Q&A App
        </Typography>
        <Typography variant="body1">
          This is the starting point of our application.
        </Typography>
      </Box>
    </Container>
  );
}

export default HomePage;