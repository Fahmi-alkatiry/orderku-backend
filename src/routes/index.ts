import { Router } from 'express';
import authRoutes from './auth.routes';
import orderRoutes from './order.routes';
import productRoutes from './product.routes'; // Import baru

const router = Router();

router.use('/auth', authRoutes);
router.use('/orders', orderRoutes);
router.use('/products', productRoutes); // Daftarkan di sini

export default router;