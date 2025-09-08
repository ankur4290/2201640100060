import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import URLShortenerPage from './pages/URLShortenerPage';
import URLStatisticsPage from './pages/URLStatisticsPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/shorten" replace />} />
        <Route path="/shorten" element={<URLShortenerPage />} />
        <Route path="/statistics" element={<URLStatisticsPage />} />
        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
