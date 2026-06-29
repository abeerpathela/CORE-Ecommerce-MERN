import ProductCard from '../components/product/ProductCard';
import EmptyState from '../components/ui/EmptyState';
import { catalog } from '../data/catalog';
import useStore from '../hooks/useStore';

export default function Wishlist() {
  const { wishlist } = useStore();
  const products = catalog.filter((product) => wishlist.includes(product.id));

  if (!products.length) {
    return <EmptyState icon="♡" title="Save what speaks to you." copy="Tap the heart on any piece and it will wait here while you decide." />;
  }

  return (
    <div className="wishlist-page page-width">
      <header className="page-title">
        <p className="eyebrow">YOUR SHORTLIST</p>
        <h1>Saved pieces <span>({products.length})</span></h1>
        <p>A quiet place for the objects you're still thinking about.</p>
      </header>
      <div className="product-grid catalog-grid">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
