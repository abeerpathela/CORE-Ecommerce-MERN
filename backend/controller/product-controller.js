import { asyncHandler } from '../middleware/error.js';
import productService from '../services/product.service.js';

export const listProducts = asyncHandler(async (request, response) => {
  const result = await productService.list(request.query, request.app.locals.database?.connected);
  response.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  response.json(result);
});

export const getProduct = asyncHandler(async (request, response) => {
  const product = await productService.getById(request.params.id, request.app.locals.database?.connected);
  if (!product) {
    const error = new Error('Product not found');
    error.status = 404;
    throw error;
  }
  response.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=600');
  response.json({ product });
});

export const getProducts = listProducts;
export const getProductById = getProduct;
