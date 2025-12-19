import { Request } from 'express';

// Menambahkan properti 'user' ke dalam Request Express
// agar TypeScript tidak error saat kita akses req.user di controller
declare global {
  namespace Express {
    interface Request {
      user?: {
        restaurantId: number;
        email: string;
      };
    }
  }
}