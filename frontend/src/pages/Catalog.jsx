import { useEffect, useMemo, useState } from 'react';
import { Close, FilterList, Search } from '@mui/icons-material';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import ProductSkeleton from '../components/product/ProductSkeleton';
import EmptyState from '../components/ui/EmptyState';
import { catalog, categories } from '../data/catalog';
import { fetchProducts } from '../service/api';

const PAGE_SIZE = 8;

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const search = params.get('search') || '';
  const category = params.get('category') || 'All';
  const sort = params.get('sort') || 'featured';
  const maxPrice = Number(params.get('maxPrice') || 25000);
  const page = Math.max(Number(params.get('page') || 1), 1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchProducts().then((result) => {
      if (active) setProducts(result.products || result);
    }).catch((requestError) => {
      if (active) setError(requestError.message || 'The collection could not be loaded.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    const list = products.filter((product) =>
      (!query || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query)) &&
      (category === 'All' || product.category === category) &&
      product.price <= maxPrice
    );
    return [...list].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return a.badge === 'New' ? -1 : 1;
      return catalog.findIndex((item) => item.id === a.id) - catalog.findIndex((item) => item.id === b.id);
    });
  }, [products, search, category, maxPrice, sort]);

  const pages = Math.max(Math.ceil(filtered.length / PAGE_SIZE), 1);
  const visible = filtered.slice((Math.min(page, pages) - 1) * PAGE_SIZE, Math.min(page, pages) * PAGE_SIZE);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All' || (key === 'sort' && value === 'featured')) next.delete(key);
    else next.set(key, value);
    if (key !== 'page') next.delete('page');
    setParams(next);
  };

  return (
    <div className="catalog-page page-width">
      <header className="catalog-header">
        <div><p className="eyebrow">THE FULL EDIT</p><h1>Objects worth living with.</h1></div>
        <p>Fewer, better things. Each piece is selected for function, character, and the ability to age gracefully.</p>
      </header>

      <div className="catalog-toolbar">
        <form className="catalog-search" onSubmit={(event) => event.preventDefault()}>
          <Search />
          <input
            value={search}
            onChange={(event) => updateParam('search', event.target.value)}
            placeholder="Search the collection"
            aria-label="Search the collection"
          />
          {search && <button onClick={() => updateParam('search', '')} aria-label="Clear search"><Close /></button>}
        </form>
        <button className="filter-trigger" onClick={() => setFiltersOpen((value) => !value)}>
          <FilterList /> Filters
        </button>
        <label className="sort-control">
          <span>Sort by</span>
          <select value={sort} onChange={(event) => updateParam('sort', event.target.value)}>
            <option value="featured">Featured</option>
            <option value="rating">Most loved</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </label>
      </div>

      <div className="catalog-layout">
        <aside className={`filters ${filtersOpen ? 'is-open' : ''}`}>
          <div className="filter-mobile-head"><strong>Filters</strong><button onClick={() => setFiltersOpen(false)}><Close /></button></div>
          <div className="filter-group">
            <h3>Category</h3>
            {categories.map((item) => (
              <label key={item}>
                <input type="radio" checked={category === item} onChange={() => updateParam('category', item)} />
                <span>{item}</span>
                <small>{item === 'All' ? products.length : products.filter((product) => product.category === item).length}</small>
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h3>Price ceiling</h3>
            <input type="range" min="3000" max="25000" step="1000" value={maxPrice} onChange={(event) => updateParam('maxPrice', event.target.value)} />
            <div className="range-label"><span>₹3k</span><strong>Up to ₹{Math.round(maxPrice / 1000)}k</strong></div>
          </div>
          <button className="button button-primary filter-apply" onClick={() => setFiltersOpen(false)}>Show {filtered.length} pieces</button>
        </aside>

        <section className="catalog-results">
          <div className="results-summary">
            <span>{loading ? 'Gathering the collection…' : `${filtered.length} ${filtered.length === 1 ? 'piece' : 'pieces'}`}</span>
            {(search || category !== 'All' || maxPrice < 25000) && (
              <button className="text-button" onClick={() => setParams({})}>Clear all</button>
            )}
          </div>
          {error ? (
            <div className="inline-error"><strong>We hit a small snag.</strong><p>{error}</p><button className="button button-primary" onClick={() => window.location.reload()}>Try again</button></div>
          ) : loading ? (
            <div className="product-grid catalog-grid">{Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}</div>
          ) : visible.length ? (
            <>
              <div className="product-grid catalog-grid">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div>
              {pages > 1 && (
                <nav className="pagination" aria-label="Catalog pagination">
                  <button disabled={page <= 1} onClick={() => updateParam('page', page - 1)}>← Previous</button>
                  {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
                    <button className={page === number ? 'active' : ''} key={number} onClick={() => updateParam('page', number)}>{number}</button>
                  ))}
                  <button disabled={page >= pages} onClick={() => updateParam('page', page + 1)}>Next →</button>
                </nav>
              )}
            </>
          ) : (
            <EmptyState icon="⌕" title="Nothing fits that edit." copy="Try widening your search or clearing a filter—we may still have the right piece." action="Reset collection" to="/shop" />
          )}
        </section>
      </div>
      {filtersOpen && <button className="filter-backdrop" onClick={() => setFiltersOpen(false)} aria-label="Close filters" />}
    </div>
  );
}
