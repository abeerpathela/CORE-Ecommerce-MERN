import { ArrowForward, LocalShippingOutlined, Replay, VerifiedUserOutlined } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { catalog, categories } from '../data/catalog';

export default function Home() {
  const featured = catalog.slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE CONSIDERED EDIT · 2026</p>
          <h1>Objects that make the everyday feel <em>exceptional.</em></h1>
          <p className="hero-intro">
            A quiet collection of design-led essentials—chosen for how they work,
            how they last, and how they make a space feel.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/shop">Explore the collection <ArrowForward /></Link>
            <Link className="text-link" to="/shop?sort=rating">Shop most loved <span>↗</span></Link>
          </div>
          <div className="hero-proof">
            <span><strong>4.8</strong> average rating</span>
            <span><strong>2,400+</strong> happy spaces</span>
          </div>
        </div>
        <div className="hero-visual">
          <img src={catalog[1].image} alt="Forma lounge chair in a calm interior" />
          <div className="hero-product-note">
            <div><span>EDITOR'S OBJECT</span><strong>Forma Lounge Chair</strong></div>
            <Link to={`/product/${catalog[1].id}`}>View piece <ArrowForward /></Link>
          </div>
        </div>
        <div className="hero-index">01 <span>/</span> 04</div>
      </section>

      <section className="benefit-strip page-width">
        <div><LocalShippingOutlined /><span><strong>Free considered delivery</strong>On orders above ₹5,000</span></div>
        <div><Replay /><span><strong>30 days to decide</strong>Simple, flexible returns</span></div>
        <div><VerifiedUserOutlined /><span><strong>Designed to endure</strong>Two-year product care</span></div>
      </section>

      <section className="section page-width">
        <div className="section-heading">
          <div><p className="eyebrow">CURATED FOR NOW</p><h2>The pieces people keep.</h2></div>
          <Link className="text-link" to="/shop">View all pieces <ArrowForward /></Link>
        </div>
        <div className="product-grid featured-grid">
          {featured.map((product, index) => <ProductCard key={product.id} product={product} priority={index < 2} />)}
        </div>
      </section>

      <section className="editorial page-width">
        <div className="editorial-image">
          <img src={catalog[9].image} alt="A considered desk setup" loading="lazy" />
        </div>
        <div className="editorial-copy">
          <p className="eyebrow">THE QUIET WORKSPACE</p>
          <h2>Clear the noise.<br />Keep the good tools.</h2>
          <p>A focused edit for a workspace that supports better ideas, from tactile keys to honest materials.</p>
          <Link className="button button-light" to="/shop?category=Workspace">Shop the workspace <ArrowForward /></Link>
        </div>
      </section>

      <section className="section page-width">
        <div className="section-heading">
          <div><p className="eyebrow">SHOP BY MOOD</p><h2>Find your corner.</h2></div>
        </div>
        <div className="category-grid">
          {categories.filter((category) => category !== 'All').slice(0, 6).map((category, index) => {
            const item = catalog.find((product) => product.category === category);
            return (
              <Link className="category-card" key={category} to={`/shop?category=${category}`}>
                <img src={item.image} alt="" loading="lazy" />
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{category}</h3>
                <ArrowForward />
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
