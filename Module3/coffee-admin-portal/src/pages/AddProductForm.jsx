import { useState, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export default function AddProductForm() {
  const { addProduct } = useProducts();
  const navigate = useNavigate();
  const formId = useId(); // Generates unique accessible IDs

  const [formData, setFormData] = useState({
    name: '',
    origin: '',
    price: '',
    description: '',
  });
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await addProduct(formData);
      navigate('/products');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="page-container">
      <form onSubmit={handleSubmit} className="admin-form">
        <h2>Add New Coffee Product</h2>
        {error && <p className="error-msg">{error}</p>}

        <label htmlFor={`${formId}-name`}>Product Name</label>
        <input
          id={`${formId}-name`}
          type="text"
          name="name"
          placeholder="e.g., Ethiopian Yirgacheffe"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor={`${formId}-origin`}>Origin</label>
        <input
          id={`${formId}-origin`}
          type="text"
          name="origin"
          placeholder="e.g., Ethiopia"
          value={formData.origin}
          onChange={handleChange}
          required
        />

        <label htmlFor={`${formId}-price`}>Price ($)</label>
        <input
          id={`${formId}-price`}
          type="number"
          name="price"
          step="0.01"
          min="0"
          placeholder="14.50"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <label htmlFor={`${formId}-description`}>Description</label>
        <textarea
          id={`${formId}-description`}
          name="description"
          rows="3"
          placeholder="Tasting notes and roast level..."
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn-primary">Add Product</button>
      </form>
    </section>
  );
}
