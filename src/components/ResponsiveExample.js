import React from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';

export default function ResponsiveExample() {
  return (
    <Box
      sx={{
        maxWidth: 600,
        margin: 'auto',
        padding: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        bgcolor: 'background.paper',
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Typography variant="h5" component="h1" align="center">
        Responsive Form Example
      </Typography>
      <TextField
        label="Original URL"
        variant="outlined"
        fullWidth
        placeholder="Enter the original URL"
      />
      <Button variant="contained" color="primary" size="large">
        Shorten URL
      </Button>
    </Box>
  );
}
