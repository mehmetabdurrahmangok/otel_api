import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma'; // Singleton prisma
import catchAsync from '../utils/catchAsync';
import AppError from '../utils/AppError';

// Yardımcı Fonksiyon: Token Üretme
const signToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET as string, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  } as jwt.SignOptions); // <--- ÇÖZÜM BURADA
};

export const register = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const { email, password, name } = req.body;

  // 1) Email kullanılıyor mu kontrol et
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    return next(new AppError('Bu email adresi zaten kullanımda.', 400));
  }

  // 2) Şifreyi hashle (Güvenlik)
  const hashedPassword = await bcrypt.hash(password, 12);

  // 3) Yeni kullanıcıyı oluştur
  const newUser = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
  });

  // 4) Token üret ve gönder
  const token = signToken(newUser.id);

  // Şifreyi client'a geri göndermemek için undefined yapıyoruz (Response'dan silinir)
  newUser.password = undefined as any;

  res.status(201).json({
    success: true,
    token,
    data: {
      user: newUser,
    },
  });
});

export const login = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;

  // 1) Email ve şifre girilmiş mi?
  if (!email || !password) {
    return next(new AppError('Lütfen email ve şifre giriniz.', 400));
  }

  // 2) Kullanıcıyı bul
  const user = await prisma.user.findUnique({ where: { email } });

  // 3) Kullanıcı var mı VE şifre doğru mu?
  // (!user kontrolünü önce yapıp, bcrypt'i sonra çalıştırmak güvenlik açığı oluşturabilir, ikisini beraber kontrol ediyoruz)
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return next(new AppError('Hatalı email veya şifre.', 401));
  }

  // 4) Her şey tamamsa token gönder
  const token = signToken(user.id);

  // Şifreyi gizle
  user.password = undefined as any;

  res.status(200).json({
    success: true,
    token,
    data: {
      user,
    },
  });
});

export const getMe = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: {
      user: req.user, // Middleware sayesinde burası dolu geliyor
    },
  });
};