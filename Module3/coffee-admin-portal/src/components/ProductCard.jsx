import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div>
        <div className="card-header">
          <h3>{product.name}</h3>
          <span className="price-badge">${Number(product.price).toFixed(2)}</span>
        </div>
        <p className="origin-tag"><strong>Origin:</strong> {product.origin}</p>
        <p className="description">{product.description}</p>
      </div>
      <Link to={`/products/${product.id}`} className="btn-secondary">
        Manage / Edit Product
      </Link>
    </article>
  );
}
