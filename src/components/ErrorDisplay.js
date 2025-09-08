import React from 'react';
import { Alert, AlertTitle, Box } from '@mui/material';

const ErrorDisplay = ({ errors }) => {
  if (!errors || errors.length === 0) return null;

  return (
    <Box sx={{ mt: 2 }}>
      <Alert severity="error">
        <AlertTitle>Error</AlertTitle>
        <ul>
          {errors.map((err, idx) => (
            <li key={idx}>{err}</li>
          ))}
        </ul>
      </Alert>
    </Box>
  );
};

export default ErrorDisplay;
