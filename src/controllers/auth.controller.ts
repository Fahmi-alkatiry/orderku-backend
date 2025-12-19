import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.registerRestaurant(req.body);
    res.status(201).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.loginRestaurant(req.body);
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.user!.restaurantId; // Dari middleware auth
    const result = await authService.getRestaurantProfile(id);
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.user!.restaurantId;
    const result = await authService.updateRestaurantProfile(id, req.body);
    res.status(200).json({ status: 'success', data: result, message: 'Profil berhasil diperbarui' });
  } catch (error) {
    next(error);
  }
};