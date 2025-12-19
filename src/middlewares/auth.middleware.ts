import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError";

// Extend Express Request type untuk menyimpan user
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

export const protect = (req: Request, res: Response, next: NextFunction) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    // Jika tidak ada token sama sekali
    return next(
      new AppError("Anda belum login, silakan login terlebih dahulu", 401)
    );
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret"
    ) as any;
    req.user = {
      restaurantId: decoded.restaurantId,
      email: decoded.email,
    };
    next();
  } catch (error) {
    return next(new AppError("Invalid token", 401));
  }
};
