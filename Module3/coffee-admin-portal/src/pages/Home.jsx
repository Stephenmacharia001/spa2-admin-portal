import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export default function Home() {
  const { storeInfo, products, loading } = useProducts();

  if (loading) return <p className="status-msg">Loading portal information...</p>;

  return (
    <section className="home-hero">
      <h1>{storeInfo?.name || 'Coffee R Us'}</h1>
      <p className="hero-subtitle">
        {storeInfo?.description || 'Administrator Portal for E-Commerce Inventory'}
      </p>
      <div className="stats-box">
        <div className="stat-item">
          <span className="stat-number">{products.length}</span>
          <span className="stat-label">Active Products</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{storeInfo?.phone_number || '555-5555'}</span>
          <span className="stat-label">Support Line</span>
        </div>
      </div>
      <div className="hero-actions">
        <Link to="/products" className="btn-primary">View & Edit Catalog</Link>
        <Link to="/add-product" className="btn-secondary">Add New Coffee</Link>
      </div>
    </section>
  );
}
