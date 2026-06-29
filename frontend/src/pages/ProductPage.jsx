import { useEffect, useState } from 'react';
import {
  Add, Check, Favorite, FavoriteBorder, LocalShippingOutlined, Remove,
  Replay, ShieldOutlined, Star,
} from '@mui/icons-material';
import { Link, useParams } from 'react-router-dom';
import PageLoader from '../components/ui/PageLoader';
import ProductCard from '../components/product/ProductCard';
import { catalog, formatCurrency } from '../data/catalog';
import useStore from '../hooks/useStore';
import { fetchProduct } from '../service/api';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState({ loading: true, error: '' });
  const { addToCart, wishlist, toggleWishlist } = useStore();

  useEffect(() => {
    let active = true;
    setStatus({ loading: true, error: '' });
    fetchProduct(id).then((item) => {
      if (active) setProduct(item);
    }).catch((error) => {
      if (active) setStatus({ loading: false, error: error.message || 'This piece could not be found.' });
    }).finally(() => {
      if (active) setStatus((current) => ({ ...current, loading: false }));
    });
    return () => { active = false; };
  }, [id]);

  if (status.loading) return <PageLoader />;
  if (status.error || !product) {
    return <section className="empty-state"><span className="empty-icon">?</span><h1>That piece has moved.</h1><p>{status.error}</p><Link className="button button-primary" to="/shop">Back to the collection</Link></section>;
  }

  const saved = wishlist.includes(product.id);
  const related = catalog.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);

  return (
    <>
      <div className="product-page page-width">
        <nav className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/shop">Collection</Link><span>/</span><strong>{product.name}</strong></nav>
        <div className="product-detail-grid">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
            <span>{product.badge}</span>
          </div>
          <div className="detail-copy">
            <p className="eyebrow">{product.category} · {product.color}</p>
            <h1>{product.name}</h1>
            <div className="detail-rating"><span><Star /> {product.rating}</span><button>{product.reviews} considered reviews</button></div>
            <div className="detail-price"><strong>{formatCurrency(product.price)}</strong><span>{formatCurrency(product.originalPrice)}</span><small>inclusive of taxes</small></div>
            <p className="detail-description">{product.description}</p>
            <ul className="feature-list">
              {product.features.map((feature) => <li key={feature}><Check />{feature}</li>)}
            </ul>
            <div className="purchase-row">
              <div className="quantity-control" aria-label="Quantity">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Remove /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(Math.min(10, quantity + 1))} aria-label="Increase quantity"><Add /></button>
              </div>
              <button className="button button-primary add-bag" onClick={() => addToCart(product, quantity)}>Add to bag · {formatCurrency(product.price * quantity)}</button>
              <button className={`detail-save ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label="Save item">
                {saved ? <Favorite /> : <FavoriteBorder />}
              </button>
            </div>
            <div className="service-notes">
              <div><LocalShippingOutlined /><span><strong>Complimentary delivery</strong>2–5 working days</span></div>
              <div><Replay /><span><strong>Easy returns</strong>30 days to decide</span></div>
              <div><ShieldOutlined /><span><strong>Product care</strong>Two-year guarantee</span></div>
            </div>
            <details><summary>Materials & care <span>+</span></summary><p>Made with durable, responsibly selected materials. Wipe clean with a soft, dry cloth and store away from direct heat.</p></details>
            <details><summary>Delivery & returns <span>+</span></summary><p>Dispatched in 1–2 working days. Complimentary returns are accepted within 30 days in original condition.</p></details>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section page-width related-section">
          <div className="section-heading"><div><p className="eyebrow">ALSO CONSIDER</p><h2>Good company.</h2></div></div>
          <div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </section>
      )}
    </>
  );
}
