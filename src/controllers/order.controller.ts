import { Request, Response, NextFunction } from 'express';
import * as orderService from '../services/order.service';
import { getIO } from '../socket/socketServer';

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await orderService.createOrder(req.body);
    
    // --- REALTIME TRIGGER ---
    // Emit ke room "resto_ID" agar kasir langsung bunyi
    try {
      const io = getIO();
      io.to(`resto_${req.body.restaurantId}`).emit('new_order', order);
    } catch (e) {
      console.warn('Socket emit failed but order created');
    }

    res.status(201).json({ status: 'success', data: order });
  } catch (error) {
    next(error);
  }
};

export const getMyOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Ambil ID dari token JWT (req.user)
    const orders = await orderService.getOrdersByRestaurant(req.user!.restaurantId);
    res.status(200).json({ status: 'success', data: orders });
  } catch (error) {
    next(error);
  }
};

export const updateStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id);
    const { status } = req.body;
    const restaurantId = req.user!.restaurantId;

    const updatedOrder = await orderService.updateOrderStatus(orderId, status, restaurantId);

    // --- LOGIKA REAL-TIME UPDATE KE PELANGGAN ---
    try {
      const io = getIO();
      // Emit event ke room restoran (bisa juga spesifik room order jika mau lebih private)
      // Event: 'order_status_updated'
      io.to(`resto_${restaurantId}`).emit('order_status_updated', updatedOrder);
    } catch (e) {
      console.error("Socket emit error:", e);
    }
    // --------------------------------------------

    res.status(200).json({ status: 'success', data: updatedOrder });
  } catch (error) {
    next(error);
  }
};

// --- HANDLER BARU ---
export const removeOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id);
    const restaurantId = req.user!.restaurantId;

    await orderService.deleteOrder(orderId, restaurantId);

    res.status(200).json({ status: 'success', message: 'Pesanan berhasil dihapus' });
  } catch (error) {
    next(error);
  }
};

export const getOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = parseInt(req.params.id);
    const order = await orderService.getOrderById(orderId);
    res.status(200).json({ status: 'success', data: order });
  } catch (error) {
    next(error);
  }
};
