import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ProductService } from '../services/ProductService';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const brand = searchParams.get('brand');
        const category = searchParams.get('category');
        const query = searchParams.get('q');
        const filters = {};
        if (brand) filters.brand = brand;
        if (category) filters.category = category;
        if (query) filters.q = query;
        
        const data = await ProductService.getProducts(filters);
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value;
    if (query) {
      navigate(`/collections?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="pt-32 pb-section-gap">
      {/* Search & Header Section */}
      <header className="max-w-max-width mx-auto px-margin-desktop mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
          <div>
            <h1 className="font-display-lg text-display-lg md:text-display-lg mb-4">Curated Essentials</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">Discover our latest collection of meticulously crafted pieces designed for the modern individual.</p>
          </div>
          <div className="flex justify-end">
            <form onSubmit={handleSearch} className="relative w-full max-w-sm floating-label-input">
              <input name="search" className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" id="product-search" placeholder=" " type="text"/>
              <label className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps" htmlFor="product-search">SEARCH COLLECTION</label>
              <button type="submit" className="material-symbols-outlined absolute right-0 top-3 text-on-surface-variant cursor-pointer hover:text-primary transition-colors">search</button>
            </form>
          </div>
        </div>
      </header>
      
      {/* Sticky Filter Bar */}
      <section className="sticky top-[88px] bg-surface/95 backdrop-blur-sm z-40 border-y border-outline-variant/30 mb-12">
        <div className="max-w-max-width mx-auto px-margin-desktop py-4 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center space-x-6 overflow-x-auto no-scrollbar">
            <button className="font-label-caps text-label-caps tracking-widest text-primary flex items-center">
              <span className="material-symbols-outlined mr-2">tune</span> FILTERS
            </button>
            <div className="h-4 w-[1px] bg-outline-variant hidden sm:block"></div>
            <div className="flex space-x-4">
              {['OUTERWEAR', 'COUTURE', 'TAILORING', 'SUITING'].map(sub => (
                <button 
                  key={sub}
                  onClick={() => navigate(`/collections?category=${sub}`)}
                  className={`px-4 py-1.5 rounded-full font-label-caps text-[10px] transition-colors ${searchParams.get('category') === sub ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant hover:bg-primary hover:text-on-primary'}`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="font-label-md text-label-md text-on-surface-variant">Showing {products.length} Results</span>
            <select className="bg-transparent font-label-caps text-label-caps border-none focus:ring-0 cursor-pointer outline-none">
              <option>SORT BY: FEATURED</option>
              <option>PRICE: LOW TO HIGH</option>
              <option>PRICE: HIGH TO LOW</option>
              <option>NEWEST</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-max-width mx-auto px-margin-desktop">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Shop;
