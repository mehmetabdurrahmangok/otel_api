import { Request, Response, NextFunction } from 'express';
import AppError from '../utils/AppError';

const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || 'Sunucu tarafında bir hata oluştu';

  // Geliştirme ortamındaysak hatanın detayını (stack) görelim
  if (process.env.NODE_ENV === 'development') {
    console.error('💥 HATA DETAYI:', err);
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message,
    // Stack trace'i sadece development modunda gösterelim, production'da gizleyelim
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

export default errorMiddleware;