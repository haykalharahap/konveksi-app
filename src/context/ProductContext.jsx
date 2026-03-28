import React, { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

const initialProducts = [
  {
    id: '1',
    name: 'Premium Cotton T-Shirt',
    price: 150000,
    category: 'T-Shirt',
    imageUrl: '/tshirt-mockup.png',
    description: 'High-quality 100% cotton t-shirt with custom printed design options. Perfect for casual wear and daily comfort.',
  },
  {
    id: '2',
    name: 'Corporate Polo Shirt',
    price: 220000,
    category: 'Polo',
    imageUrl: '/polo-shirt-mockup.png',
    description: 'Professional lacoste cotton polo shirt ideal for company uniforms. Includes custom embroidery of your company logo.',
  },
  {
    id: '3',
    name: 'Streetwear Hoodie',
    price: 350000,
    category: 'Jacket',
    imageUrl: '/hoodie-mockup.png',
    description: 'Heavyweight fleece hoodie perfect for cold weather. Excellent canvas for screen printing or DTF.',
  },
  {
    id: '4',
    name: 'Varsity Jacket',
    price: 450000,
    category: 'Jacket',
    imageUrl: '/varsity-jacket-mockup.png',
    description: 'Classic collegiate varsity jacket with premium leather sleeves and wool body. Highly customizable.',
  }
];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('konveksi_products_v2');
    return savedProducts ? JSON.parse(savedProducts) : initialProducts;
  });

  useEffect(() => {
    localStorage.setItem('konveksi_products_v2', JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now().toString(),
    };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id, updatedData) => {
    setProducts(products.map(p => (p.id === id ? { ...p, ...updatedData } : p)));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
