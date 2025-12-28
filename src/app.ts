import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import AppError from './utils/AppError';
import errorMiddleware from './middlewares/error.middleware';

// 1. ADIM: Route dosyasını import etmeyi unutma!
import authRouter from './routes/auth.route'; 

const app: Application = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Test rotası (Opsiyonel)
app.get('/', (req, res) => {
  res.json({ message: 'API Çalışıyor' });
});

// 2. ADIM: Rotayı BURAYA, hata yakalayıcılardan ÖNCE ekle
// (Prefix: /api/v1/auth -> Route: /register => Sonuç: /api/v1/auth/register)
app.use('/api/v1/auth', authRouter); 

// 3. ADIM: Bulunamayan Rota (404) - BU EN SONDA OLMALI (Ama Rotalardan Sonra)
app.all(/(.*)/, (req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`${req.originalUrl} adresi bu sunucuda bulunamadı!`, 404));
});

// 4. ADIM: Global Hata Yönetimi - EN DİPTE
app.use(errorMiddleware);

export default app;