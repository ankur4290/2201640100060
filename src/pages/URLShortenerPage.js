import React, { useState } from 'react';
import { TextField, Button, Typography, Box, Grid, Paper } from '@mui/material';
import URLShortenerResult from '../components/URLShortenerResult';
import ErrorDisplay from '../components/ErrorDisplay';
import logger from '../services/logger';

const MAX_URLS = 5;

const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const isValidShortcode = (code) => {
  return /^[a-zA-Z0-9_-]{3,20}$/.test(code);
};

const URLShortenerPage = () => {
  const [urls, setUrls] = useState(
    Array(MAX_URLS).fill({ originalUrl: '', validity: '', shortcode: '' })
  );
  const [errors, setErrors] = useState([]);
  const [results, setResults] = useState([]);

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index] = { ...newUrls[index], [field]: value };
    setUrls(newUrls);
    logger.info('Input changed at row ' + (index + 1) + ', field: ' + field + ', value: ' + value);
  };

  const validateInputs = () => {
    const newErrors = [];
    const shortcodes = new Set();

    urls.forEach((entry, idx) => {
      if (!entry.originalUrl) return; // skip empty rows

      if (!isValidUrl(entry.originalUrl)) {
        newErrors.push('Row ' + (idx + 1) + ': Invalid URL format.');
      }

      if (entry.validity && (!Number.isInteger(Number(entry.validity)) || Number(entry.validity) <= 0)) {
        newErrors.push('Row ' + (idx + 1) + ': Validity must be a positive integer.');
      }

      if (entry.shortcode) {
        if (!isValidShortcode(entry.shortcode)) {
          newErrors.push('Row ' + (idx + 1) + ': Shortcode must be 3-20 alphanumeric characters, underscores or hyphens.');
        }
        if (shortcodes.has(entry.shortcode)) {
          newErrors.push('Row ' + (idx + 1) + ': Duplicate shortcode \'' + entry.shortcode + '\'.');
        }
        shortcodes.add(entry.shortcode);
      }
    });

    setErrors(newErrors);
    if (newErrors.length > 0) {
      logger.warn('Validation errors: ' + newErrors.join('; '));
    }
    return newErrors.length === 0;
  };

  const handleSubmit = async () => {
    if (!validateInputs()) return;

    // Simulate API call and generate shortcodes if not provided
    const newResults = urls
      .filter((entry) => entry.originalUrl)
      .map((entry) => {
        const shortcode = entry.shortcode || Math.random().toString(36).substring(2, 8);
        const validityMinutes = entry.validity ? Number(entry.validity) : 30;
        const expiryDate = new Date(Date.now() + validityMinutes * 60000);
        return {
          originalUrl: entry.originalUrl,
          shortcode,
          expiryDate: expiryDate.toLocaleString(),
          shortUrl: window.location.origin + '/' + shortcode,
        };
      });

    setResults(newResults);
    setErrors([]);
    logger.info('URLs shortened: ' + newResults.map(r => r.shortUrl).join(', '));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>
      <Typography variant="body1" gutterBottom>
        You can shorten up to 5 URLs concurrently.
      </Typography>
      <Grid container spacing={2}>
        {urls.map((entry, idx) => (
          <Grid item xs={12} key={idx}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6">URL {idx + 1}</Typography>
              <TextField
                label="Original URL"
                fullWidth
                margin="normal"
                value={entry.originalUrl}
                onChange={(e) => handleChange(idx, 'originalUrl', e.target.value)}
              />
              <TextField
                label="Validity (minutes, default 30)"
                fullWidth
                margin="normal"
                value={entry.validity}
                onChange={(e) => handleChange(idx, 'validity', e.target.value)}
                type="number"
                inputProps={{ min: 1 }}
              />
              <TextField
                label="Preferred Shortcode (optional)"
                fullWidth
                margin="normal"
                value={entry.shortcode}
                onChange={(e) => handleChange(idx, 'shortcode', e.target.value)}
              />
            </Paper>
          </Grid>
        ))}
      </Grid>
      {errors.length > 0 && <ErrorDisplay errors={errors} />}
      <Box sx={{ mt: 2 }}>
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Shorten URLs
        </Button>
      </Box>
      {results.length > 0 && <URLShortenerResult results={results} />}
    </Box>
  );
};

export default URLShortenerPage;
