import { Request, Response, NextFunction } from 'express';
import { info } from '../utils/logger';

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  info(`404 Not Found - ${req.originalUrl}`);
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};