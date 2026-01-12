// Simple logger utility to standardize logging
// In a real app, you might use 'winston' or 'pino' here
import fs from 'fs';
import path from 'path';

const logDir = path.join(process.cwd(), 'logs');

// Ensure log directory exists
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const logFile = path.join(logDir, 'app.log');

const writeToFile = (message: string) => {
  fs.appendFile(logFile, message + '\n', (err) => {
    if (err) console.error('Failed to write to log file:', err);
  });
};

export const info = (message: string) => {
  const log = `[INFO] ${new Date().toISOString()}: ${message}`;
  console.log(log);
  writeToFile(log);
};

export const error = (message: string, error?: any) => {
  const errString = error ? (error instanceof Error ? error.stack : String(error)) : '';
  const log = `[ERROR] ${new Date().toISOString()}: ${message} ${errString}`;
  console.error(log);
  writeToFile(log);
};