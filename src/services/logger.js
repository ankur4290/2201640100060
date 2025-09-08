/**
 * Custom Logging Middleware
 * Logs messages with levels and timestamps.
 * Avoids using console.log or built-in loggers.
 * For demonstration, logs are stored in-memory and can be extended to send to external services.
 */

const logs = [];

const levels = {
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR',
};

function formatMessage(level, message) {
  const timestamp = new Date().toISOString();
  return '[' + timestamp + '] [' + level + '] ' + message;
}

const logger = {
  info: function(message) {
    const formatted = formatMessage(levels.INFO, message);
    logs.push(formatted);
    // Here you can extend to send logs to a server or save to file
  },
  warn: function(message) {
    const formatted = formatMessage(levels.WARN, message);
    logs.push(formatted);
  },
  error: function(message) {
    const formatted = formatMessage(levels.ERROR, message);
    logs.push(formatted);
  },
  getLogs: function() {
    return logs.slice();
  },
};

export default logger;
