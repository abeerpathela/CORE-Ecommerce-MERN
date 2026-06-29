import { Link } from 'react-router-dom';

export default function EmptyState({ icon = '◇', title, copy, action = 'Explore the collection', to = '/shop' }) {
  return (
    <section className="empty-state">
      <span className="empty-icon">{icon}</span>
      <p className="eyebrow">ROOM TO DISCOVER</p>
      <h1>{title}</h1>
      <p>{copy}</p>
      <Link className="button button-primary" to={to}>{action}</Link>
    </section>
  );
}
