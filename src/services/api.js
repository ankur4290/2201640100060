import axios from 'axios';
import logger from './logger';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // change this to whatever API they give
});

// Add request interceptor for logging
api.interceptors.request.use(
  function (config) {
    logger.info('API Request: ' + config.method.toUpperCase() + ' ' + config.url);
    return config;
  },
  function (error) {
    logger.error('API Request Error: ' + error.message);
    return Promise.reject(error);
  }
);

// Add response interceptor for logging
api.interceptors.response.use(
  function (response) {
    logger.info('API Response: ' + response.status + ' ' + response.config.url);
    return response;
  },
  function (error) {
    if (error.response) {
      logger.error('API Response Error: ' + error.response.status + ' ' + error.response.config.url);
    } else {
      logger.error('API Response Error: ' + error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
