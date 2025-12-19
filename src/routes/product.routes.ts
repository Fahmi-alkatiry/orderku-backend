import { Router } from 'express';
import { protect } from '../middlewares/auth.middleware';
import * as productController from '../controllers/product.controller';

const router = Router();

// Public (Untuk Menu Pelanggan)
router.get('/menu/:slug', productController.getMenu);

// Private (Untuk Admin)
router.get('/', protect, productController.list); // <--- TAMBAHKAN INI
router.post('/', protect, productController.create);
router.put('/:id', protect, productController.update);
router.delete('/:id', protect, productController.remove);

export default router;