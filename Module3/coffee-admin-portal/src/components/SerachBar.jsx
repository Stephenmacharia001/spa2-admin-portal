import { useEffect, useRef } from 'react';

export default function SearchBar({ searchTerm, onSearchChange }) {
  const inputRef = useRef(null);

  // Automatically focus the search input when component mounts
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="search-container">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search by coffee name, origin, or description..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search products"
        className="search-input"
      />
      {searchTerm && (
        <button
          type="button"
          onClick={() => onSearchChange('')}
          className="btn-clear"
        >
          Clear
        </button>
      )}
    </div>
  );
}
