import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { ZodError } from 'zod';
import { ApiResponse } from '../utils/apiResponse';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    return ApiResponse.error(res, err.message, err.statusCode, (err as any).errors);
  }

  if (err instanceof ZodError) {
    const errors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    return ApiResponse.error(res, 'Error de validación', 400, errors);
  }

  if (err.name === 'JsonWebTokenError') {
    return ApiResponse.error(res, 'Token inválido', 401);
  }

  if (err.name === 'TokenExpiredError') {
    return ApiResponse.error(res, 'Token expirado', 401);
  }

  console.error('Error no manejado:', err);
  return ApiResponse.error(res, 'Error interno del servidor', 500);
};
