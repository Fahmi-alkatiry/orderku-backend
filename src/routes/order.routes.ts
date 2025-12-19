import { Router } from 'express';
import { validate } from '../middlewares/validate.middleware';
import { protect } from '../middlewares/auth.middleware';
import * as schemas from '../schemas/order.schema';
import * as orderController from '../controllers/order.controller';
import * as productController from '../controllers/product.controller';

const router = Router();

// Public Routes (Untuk Pelanggan)
router.get('/menu/:slug', productController.getMenu);
router.post('/', validate(schemas.createOrderSchema), orderController.createOrder);

// Protected Routes (Untuk Kasir/Admin)
router.get('/', protect, orderController.getMyOrders);
router.patch('/:id/status', protect, orderController.updateStatus);
// --- ROUTE BARU ---
router.delete('/:id', protect, orderController.removeOrder); 
router.get('/:id', orderController.getOrder);

export default router;