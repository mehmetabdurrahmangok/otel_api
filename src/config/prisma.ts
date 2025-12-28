import { PrismaClient } from '@prisma/client';

// TypeScript için global nesneye prisma eklemesi yapıyoruz
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    // Geliştirme modundaysak veritabanı sorgularını terminale yazsın (Debug için harika)
    log: ['query', 'info', 'warn', 'error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;