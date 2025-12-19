import { Request, Response, NextFunction } from 'express';
import * as productService from '../services/product.service';

export const getMenu = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    const result = await productService.getMenuBySlug(slug);
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

// --- TAMBAHAN BARU ---

export const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // req.user dari middleware auth
    const restaurantId = req.user!.restaurantId;
    const result = await productService.createProduct({ ...req.body, restaurantId });
    res.status(201).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);
    const restaurantId = req.user!.restaurantId;
    const result = await productService.updateProduct(id, req.body, restaurantId);
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);
    const restaurantId = req.user!.restaurantId;
    await productService.deleteProduct(id, restaurantId);
    res.status(200).json({ status: 'success', message: 'Produk dihapus' });
  } catch (error) {
    next(error);
  }
};

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const restaurantId = req.user!.restaurantId;
    const products = await productService.getAllProducts(restaurantId);
    res.status(200).json({ status: 'success', data: products });
  } catch (error) {
    next(error);
  }
};