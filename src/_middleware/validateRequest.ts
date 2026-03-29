// src/_middleware/validateRequest.ts
import type { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

export function validateRequest(
  req: Request,
  next: NextFunction,
  schema: Joi.ObjectSchema
): void {
  const options = {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true,
  };

  const { error, value } = schema.validate(req.body, options);

  if (error) {
    const message = `Validation error: ${error.details.map((d) => d.message).join(', ')}`;
    next(message); // passes string to errorHandler
  } else {
    req.body = value;
    next();
  }
}