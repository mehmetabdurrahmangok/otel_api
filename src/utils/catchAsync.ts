import { Request, Response, NextFunction } from 'express';

// Tip güvenliği için bir fonksiyon tipi tanımlıyoruz
type AsyncFunction = (req: Request, res: Response, next: NextFunction) => Promise<any>;

const catchAsync = (fn: AsyncFunction) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // Fonksiyonu çalıştır, hata varsa catch ile yakala ve next() ile error handler'a gönder
    fn(req, res, next).catch(next);
  };
};

export default catchAsync;