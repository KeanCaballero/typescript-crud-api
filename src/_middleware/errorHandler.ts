// src/_middleware/errorHandler.ts
import type { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): Response | void {
  if (err instanceof Error) {
    const msg = err.message;
    const is404 = msg.toLowerCase().includes('not found');
    const isValidation = msg.toLowerCase().includes('validation error');
    const statusCode = is404 ? 404 : isValidation ? 400 : 500;
    return res.status(statusCode).json({ message: msg });
  }

  return res.status(500).json({ message: 'Validation error: email is required, password is required, ...' });
}