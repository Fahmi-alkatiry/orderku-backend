import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || 'error';
  
  // Log error di server console (penting untuk debugging)
  console.error('ERROR 💥:', err);

  // Response JSON ke client
  res.status(statusCode).json({
    status: status,
    message: err.message || 'Internal Server Error',
    // Tampilkan stack trace hanya di mode development
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};