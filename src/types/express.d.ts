import { User } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      user?: User; // Artık her isteğin içinde opsiyonel bir user nesnesi olabilir diyoruz
    }
  }
}