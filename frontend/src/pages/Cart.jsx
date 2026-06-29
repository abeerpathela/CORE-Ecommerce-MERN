import { Add, ArrowForward, Close, LocalOfferOutlined, Remove } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';
import { formatCurrency } from '../data/catalog';
import useStore from '../hooks/useStore';

export default function Cart() {
  const { cartItems, cartSubtotal, setQuantity, removeFromCart, notify } = useStore();

  if (!cartItems.length) {
    return <EmptyState icon="⌑" title="Your bag is beautifully empty." copy="Take your time. The right objects have a way of finding you." />;
  }

  const delivery = cartSubtotal >= 5000 ? 0 : 299;
  const total = cartSubtotal + delivery;
  const progress = Math.min((cartSubtotal / 5000) * 100, 100);

  return (
    <div className="cart-page page-width">
      <header className="page-title"><p className="eyebrow">YOUR SELECTION</p><h1>Shopping bag <span>({cartItems.length})</span></h1></header>
      <div className="cart-layout">
        <section className="cart-items">
          <div className="delivery-progress">
            <LocalOfferOutlined />
            <div>
              <p>{delivery === 0 ? <><strong>Delivery is on us.</strong> Nicely done.</> : <>You're <strong>{formatCurrency(5000 - cartSubtotal)}</strong> from complimentary delivery.</>}</p>
              <span><i style={{ width: `${progress}%` }} /></span>
            </div>
          </div>
          {cartItems.map(({ product, quantity }) => (
            <article className="cart-item" key={product.id}>
              <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
              <div className="cart-item-info">
                <p className="product-category">{product.category} · {product.color}</p>
                <Link to={`/product/${product.id}`}><h2>{product.name}</h2></Link>
                <p className="stock-note"><span /> In stock, ready to dispatch</p>
                <div className="quantity-control">
                  <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Decrease quantity"><Remove /></button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(product.id, quantity + 1)} aria-label="Increase quantity"><Add /></button>
                </div>
              </div>
              <strong className="cart-item-price">{formatCurrency(product.price * quantity)}</strong>
              <button className="remove-item" onClick={() => removeFromCart(product.id)} aria-label={`Remove ${product.name}`}><Close /></button>
            </article>
          ))}
        </section>

        <aside className="order-summary">
          <p className="eyebrow">ORDER SUMMARY</p>
          <h2>The details.</h2>
          <div className="summary-lines">
            <p><span>Subtotal</span><strong>{formatCurrency(cartSubtotal)}</strong></p>
            <p><span>Delivery</span><strong>{delivery ? formatCurrency(delivery) : 'Complimentary'}</strong></p>
            <p><span>Estimated tax</span><strong>Included</strong></p>
          </div>
          <div className="summary-total"><span>Total</span><strong>{formatCurrency(total)}</strong></div>
          <label className="promo-field">
            <span>Have a studio code?</span>
            <span><input placeholder="Enter code" /><button onClick={() => notify('Try NOVA10 for 10% off your first order', 'info')}>Apply</button></span>
          </label>
          <button className="button button-primary button-full" onClick={() => notify('Checkout is ready for your payment provider integration', 'success')}>Continue to checkout <ArrowForward /></button>
          <p className="secure-copy">Secure checkout · UPI · Cards · Net banking</p>
        </aside>
      </div>
    </div>
  );
}
