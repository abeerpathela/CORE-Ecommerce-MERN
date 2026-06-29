import Product from '../model/productSchema.js';
import { catalog } from '../constants/catalog.js';

const sorters = {
  'price-low': { price: 1 },
  'price-high': { price: -1 },
  rating: { rating: -1, reviews: -1 },
  newest: { createdAt: -1 },
  featured: { rating: -1 },
};

function filterDemo(query) {
  const search = query.search?.toLowerCase();
  const products = catalog.filter((product) => {
    const matchesSearch = !search || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search);
    const matchesCategory = !query.category || query.category === 'All' || product.category === query.category;
    const matchesPrice = !query.maxPrice || product.price <= Number(query.maxPrice);
    return matchesSearch && matchesCategory && matchesPrice;
  });
  const sort = query.sort || 'featured';
  products.sort((a, b) => {
    if (sort === 'price-low') return a.price - b.price;
    if (sort === 'price-high') return b.price - a.price;
    if (sort === 'newest') return a.badge === 'New' ? -1 : 1;
    return b.rating - a.rating;
  });
  return products;
}

async function list(query, connected) {
  const { page = 1, limit = 12 } = query;
  if (!connected) {
    const products = filterDemo(query);
    const offset = (page - 1) * limit;
    return {
      products: products.slice(offset, offset + limit),
      pagination: { page, limit, total: products.length, pages: Math.ceil(products.length / limit) || 1 },
      source: 'demo',
    };
  }

  const filter = { active: true };
  if (query.category && query.category !== 'All') filter.category = query.category;
  if (query.maxPrice) filter.price = { $lte: Number(query.maxPrice) };
  if (query.search) filter.$text = { $search: query.search };
  const sort = query.search ? { score: { $meta: 'textScore' } } : sorters[query.sort] || sorters.featured;
  const [products, total] = await Promise.all([
    Product.find(filter).select('-__v').sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    Product.countDocuments(filter),
  ]);
  return { products, pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 }, source: 'database' };
}

async function getById(id, connected) {
  if (!connected) return catalog.find((product) => product.id === id) || null;
  return Product.findOne({ id, active: true }).select('-__v').lean();
}

export default { list, getById };
