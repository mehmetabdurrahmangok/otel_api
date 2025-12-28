import { Router } from 'express';
import { login, register, getMe } from '../controllers/auth.controller';
import { protect } from '../middlewares/auth.middleware'; // <--- Bekçiyi çağırdık

const router = Router();

router.post('/register', register);
router.post('/login', login);

// DİKKAT: Bu satırdan sonraki tüm rotalar korumalıdır
// Sadece token'ı olan geçebilir
router.use(protect); 

router.get('/me', getMe);

export default router;