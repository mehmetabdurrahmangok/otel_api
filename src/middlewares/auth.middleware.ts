import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma';
import AppError from '../utils/AppError';
import catchAsync from '../utils/catchAsync';

export const protect = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  let token;

  // 1) Header'da token var mı kontrol et ("Bearer <token>" formatında gelir)
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('Lütfen giriş yapınız (Token bulunamadı).', 401));
  }

  // 2) Token'ı doğrula (İmza kontrolü)
  // decoded içinde { id: "...", iat: ..., exp: ... } bilgileri var
  const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as any;

  // 3) Token'daki kullanıcı hala veritabanında var mı?
  // (Kullanıcı token aldıktan sonra hesabı silinmiş olabilir)
  const currentUser = await prisma.user.findUnique({
    where: { id: decoded.id },
  });

  if (!currentUser) {
    return next(new AppError('Bu tokena ait kullanıcı artık mevcut değil.', 401));
  }

  // 4) HER ŞEY TEMİZ! Kullanıcı bilgisini request'e ekle ve devam et
  req.user = currentUser;
  next();
});