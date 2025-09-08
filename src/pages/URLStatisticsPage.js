import React, { useState, useEffect } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Collapse, IconButton } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import logger from '../services/logger';

const sampleData = [
  {
    shortcode: 'abc123',
    originalUrl: 'https://example.com',
    createdAt: '2024-06-01 10:00:00',
    expiryDate: '2024-06-01 10:30:00',
    clickCount: 5,
    clicks: [
      { timestamp: '2024-06-01 10:05:00', source: 'Google', location: 'USA' },
      { timestamp: '2024-06-01 10:10:00', source: 'Direct', location: 'USA' },
      { timestamp: '2024-06-01 10:15:00', source: 'Facebook', location: 'Canada' },
      { timestamp: '2024-06-01 10:20:00', source: 'Twitter', location: 'UK' },
      { timestamp: '2024-06-01 10:25:00', source: 'LinkedIn', location: 'India' },
    ],
  },
  // Add more sample entries as needed
];

const Row = ({ row }) => {
  const [open, setOpen] = React.useState(false);

  const handleToggle = () => {
    setOpen(!open);
    logger.info('Toggled click details for shortcode: ' + row.shortcode + ', open: ' + !open);
  };

  return (
    <>
      <TableRow>
        <TableCell>
          <IconButton size="small" onClick={handleToggle}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell>{row.shortcode}</TableCell>
        <TableCell>
          <a href={row.originalUrl} target="_blank" rel="noopener noreferrer" onClick={() => logger.info('Clicked original URL: ' + row.originalUrl)}>
            {row.originalUrl}
          </a>
        </TableCell>
        <TableCell>{row.createdAt}</TableCell>
        <TableCell>{row.expiryDate}</TableCell>
        <TableCell>{row.clickCount}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell colSpan={6} style={{ paddingBottom: 0, paddingTop: 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box margin={1}>
              <Typography variant="subtitle1" gutterBottom component="div">
                Click Details
              </Typography>
              <Table size="small" aria-label="click-details">
                <TableHead>
                  <TableRow>
                    <TableCell>Timestamp</TableCell>
                    <TableCell>Source</TableCell>
                    <TableCell>Location</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {row.clicks.map((click, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{click.timestamp}</TableCell>
                      <TableCell>{click.source}</TableCell>
                      <TableCell>{click.location}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

const URLStatisticsPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // TODO: Replace with real API call to fetch statistics
    setData(sampleData);
    logger.info('Loaded URL statistics data, entries count: ' + sampleData.length);
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener Statistics
      </Typography>
      <TableContainer component={Paper}>
        <Table aria-label="url statistics table">
          <TableHead>
            <TableRow>
              <TableCell />
              <TableCell>Shortcode</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Expiry Date</TableCell>
              <TableCell>Click Count</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, idx) => (
              <Row key={idx} row={row} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default URLStatisticsPage;
