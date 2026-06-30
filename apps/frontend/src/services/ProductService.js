import { MOCK_PRODUCTS } from './MockData';

// Determine if we should use mock data (Demo Mode) based on environment variable
// Since Vite uses import.meta.env, we check if VITE_USE_MOCK is true or if API URL is missing.
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || true; // Defaulting to true for Demo Mode phase

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ProductService = {
  async getProducts(filters = {}) {
    if (USE_MOCK) {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300));
      let products = [...MOCK_PRODUCTS];
      
      if (filters.brand) {
        products = products.filter(p => p.brand.toLowerCase() === filters.brand.toLowerCase());
      }
      if (filters.category) {
        products = products.filter(p => p.category.toLowerCase() === filters.category.toLowerCase());
      }
      if (filters.q) {
        const q = filters.q.toLowerCase();
        products = products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
      }
      
      return products;
    }
    
    // Real API Call
    const query = new URLSearchParams(filters).toString();
    const response = await fetch(`${API_URL}/products?${query}`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },

  async getProductById(id) {
    if (USE_MOCK) {
      await new Promise(resolve => setTimeout(resolve, 300));
      const product = MOCK_PRODUCTS.find(p => p.id === parseInt(id));
      if (!product) throw new Error('Product not found');
      return product;
    }

    const response = await fetch(`${API_URL}/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    return response.json();
  }
};
