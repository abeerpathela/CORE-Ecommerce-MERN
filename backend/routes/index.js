import { Router } from 'express';
import authRoutes from './auth.routes.js';
import productRoutes from './product.routes.js';

const router = Router();

router.get('/health', (request, response) => {
  response.json({
    status: 'ok',
    database: request.app.locals.database?.connected ? 'connected' : 'demo',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});
router.use('/auth', authRoutes);
router.use('/products', productRoutes);

export default router;
