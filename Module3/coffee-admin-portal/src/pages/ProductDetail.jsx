import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, updateProduct, deleteProduct, loading } = useProducts();

  const product = products.find((item) => String(item.id) === String(id));

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    origin: '',
    price: '',
    description: '',
  });
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        origin: product.origin,
        price: product.price,
        description: product.description,
      });
    }
  }, [product]);

  if (loading) return <p className="status-msg">Loading product details...</p>;
  if (!product) {
    return (
      <div className="page-container">
        <p className="error-msg">Product not found.</p>
        <Link to="/products" className="btn-secondary">Back to Catalog</Link>
      </div>
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await updateProduct(product.id, formData);
      setIsEditing(false);
      setStatusMsg('Product updated successfully!');
    } catch (err) {
      setStatusMsg(`Error: ${err.message}`);
    }
  }

  async function handleDelete() {
    try {
      await deleteProduct(product.id);
      navigate('/products');
    } catch (err) {
      setStatusMsg(`Error: ${err.message}`);
    }
  }

  return (
    <section className="page-container detail-card">
      <button onClick={() => navigate('/products')} className="btn-back">
        ← Back to Products
      </button>

      {statusMsg && <p className="success-msg">{statusMsg}</p>}

      {!isEditing ? (
        <div className="product-view">
          <div className="detail-header">
            <h2>{product.name}</h2>
            <span className="price-badge large">${Number(product.price).toFixed(2)}</span>
          </div>
          <p><strong>Origin:</strong> {product.origin}</p>
          <p><strong>Description:</strong> {product.description}</p>
          <div className="form-actions" style={{ marginTop: '1.5rem' }}>
            <button onClick={() => setIsEditing(true)} className="btn-primary">
              Edit Product Details
            </button>
            <button onClick={handleDelete} className="btn-danger">
              Delete Product
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="admin-form">
          <h2>Edit {product.name}</h2>

          <label>
            Product Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Origin
            <input
              type="text"
              name="origin"
              value={formData.origin}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Price ($)
            <input
              type="number"
              name="price"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </label>

          <div className="form-actions">
            <button type="submit" className="btn-primary">Save Changes</button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
