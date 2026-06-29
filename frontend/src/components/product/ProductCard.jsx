import { memo } from 'react';
import { Add, Favorite, FavoriteBorder } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../data/catalog';
import useStore from '../../hooks/useStore';

function ProductCard({ product, priority = false }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const saved = wishlist.includes(product.id);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img
            src={product.image}
            alt={product.name}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        </Link>
        <span className="product-badge">{product.badge}</span>
        <button
          className={`save-button ${saved ? 'is-saved' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
        >
          {saved ? <Favorite /> : <FavoriteBorder />}
        </button>
        <button className="quick-add" onClick={() => addToCart(product)}>
          <Add /> Quick add
        </button>
      </div>
      <div className="product-meta">
        <div>
          <p className="product-category">{product.category} · {product.color}</p>
          <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        </div>
        <div className="product-pricing">
          <strong>{formatCurrency(product.price)}</strong>
          <span>{formatCurrency(product.originalPrice)}</span>
          <small>{discount}% off</small>
        </div>
      </div>
      <p className="rating"><span>★</span> {product.rating} <span>({product.reviews})</span></p>
    </article>
  );
}

export default memo(ProductCard);
