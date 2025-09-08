import React from 'react';
import { Box, Typography, Paper, Link, Grid } from '@mui/material';

const URLShortenerResult = ({ results }) => {
  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Shortened URLs
      </Typography>
      <Grid container spacing={2}>
        {results.map((res, idx) => (
          <Grid item xs={12} md={6} key={idx}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Original URL:
              </Typography>
              <Link href={res.originalUrl} target="_blank" rel="noopener noreferrer">
                {res.originalUrl}
              </Link>
              <Typography variant="subtitle1" gutterBottom sx={{ mt: 1 }}>
                Short URL:
              </Typography>
              <Link href={res.shortUrl} target="_blank" rel="noopener noreferrer">
                {res.shortUrl}
              </Link>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Expiry Date: {res.expiryDate}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default URLShortenerResult;
