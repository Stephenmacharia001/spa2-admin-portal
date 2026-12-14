import { createContext, useContext } from 'react';
import { useFetch } from '../hooks/useFetch';

const ProductContext = createContext();
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';


export function ProductProvider({ children }) {
  const {
    data: products,
    setData: setProducts,
    loading: productsLoading,
    error: productsError,
  } = useFetch(`${API_URL}/coffee`);

  const { data: storeInfo, loading: storeLoading } = useFetch(`${API_URL}/store_info`);

  async function addProduct(newProduct) {
    const response = await fetch(`${API_URL}/coffee`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newProduct,
        price: parseFloat(newProduct.price),
      }),
    });

    if (!response.ok) throw new Error('Failed to add product');
    const createdProduct = await response.json();
    setProducts((prev) => [...prev, createdProduct]);
    return createdProduct;
  }

  async function updateProduct(id, updatedFields) {
    const response = await fetch(`${API_URL}/coffee/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...updatedFields,
        ...(updatedFields.price !== undefined && {
          price: parseFloat(updatedFields.price),
        }),
      }),
    });

    if (!response.ok) throw new Error('Failed to update product');
    const updatedProduct = await response.json();
    setProducts((prev) =>
      prev.map((item) => (String(item.id) === String(id) ? updatedProduct : item))
    );
    return updatedProduct;
  }

  async function deleteProduct(id) {
    const response = await fetch(`${API_URL}/coffee/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Failed to delete product');
    setProducts((prev) => prev.filter((item) => String(item.id) !== String(id)));
  }

  return (
    <ProductContext.Provider
      value={{
        products: products || [],
        storeInfo: storeInfo ? storeInfo[0] : null,
        loading: productsLoading || storeLoading,
        error: productsError,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
