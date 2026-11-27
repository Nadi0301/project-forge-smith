import { Router } from 'express';
import loginController from '../controller/login.controller';
import orderController from '../controller/order.controller';
import productController from '../controller/product.controller';

const router = Router();

router.post('/products', productController.create);
router.get('/products', productController.listAll);
router.get('/orders', orderController.findAllOrder);
router.post('/login', loginController.login);

export default router;