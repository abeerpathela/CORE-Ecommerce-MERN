import { Router } from 'express';
import { getProduct, listProducts } from '../controller/product-controller.js';
import { validateProductId, validateProductQuery } from '../middleware/validation.js';

const router = Router();

router.get('/', validateProductQuery, listProducts);
router.get('/:id', validateProductId, getProduct);

export default router;
