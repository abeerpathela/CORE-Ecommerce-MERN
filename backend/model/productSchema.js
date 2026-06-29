import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true, index: true },
  category: { type: String, required: true, index: true },
  price: { type: Number, required: true, min: 0, index: true },
  originalPrice: { type: Number, required: true, min: 0 },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  reviews: { type: Number, min: 0, default: 0 },
  badge: String,
  color: String,
  image: String,
  description: String,
  features: [String],
  active: { type: Boolean, default: true, index: true },
}, { timestamps: true });

productSchema.index({ name: 'text', category: 'text', description: 'text' });
productSchema.index({ category: 1, price: 1, rating: -1 });

export default mongoose.models.Product || mongoose.model('Product', productSchema);
