import { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';

export default function ProductList() {
  const { products, loading, error } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 150);

  if (loading) return <p className="status-msg">Loading products...</p>;
  if (error) return <p className="error-msg">Error: {error}. Ensure JSON Server is running.</p>;

  const filteredProducts = products.filter((product) => {
    const query = debouncedSearch.toLowerCase();
    return (
      product.name.toLowerCase().includes(query) ||
      product.origin.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  return (
    <section className="page-container">
      <header className="page-header">
        <h2>Product Catalog ({filteredProducts.length})</h2>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </header>

      {filteredProducts.length === 0 ? (
        <p className="status-msg">No products match "{searchTerm}".</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
