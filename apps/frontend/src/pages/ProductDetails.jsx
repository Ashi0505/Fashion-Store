import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ProductService } from '../services/ProductService';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [mainImage, setMainImage] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const { addToCart, toggleWishlist, wishlist, addRecentlyViewed, recentlyViewed } = useShop();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await ProductService.getProductById(id);
        setProduct(data);
        if (data.colors && data.colors.length > 0) setSelectedColor(data.colors[0]);
        if (data.sizes && data.sizes.length > 0) setSelectedSize(data.sizes[0]);
        if (data.images && data.images.length > 0) setMainImage(data.images[0]);
        
        addRecentlyViewed(data);

        // Fetch related products
        const related = await ProductService.getProducts({ category: data.category });
        setRelatedProducts(related.filter(p => p.id !== data.id).slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, addRecentlyViewed]);

  if (loading) return <div className="pt-32 text-center pb-section-gap font-body-md text-on-surface-variant">Loading...</div>;
  if (!product) return <div className="pt-32 text-center pb-section-gap font-body-md text-error">Product not found</div>;

  const isWishlisted = wishlist.some(p => p.id === product.id);

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize, selectedColor);
    alert('Added to cart');
  };

  return (
    <div className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-surface-container-low rounded-lg overflow-hidden relative cursor-zoom-in group">
            <img 
              src={mainImage} 
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            />
          </div>
          <div className="flex space-x-4 overflow-x-auto no-scrollbar">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setMainImage(img)}
                className={`w-20 h-24 flex-shrink-0 rounded-md overflow-hidden border-2 ${mainImage === img ? 'border-primary' : 'border-transparent'} transition-colors`}
              >
                <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest mb-2">{product.brand}</p>
          <h1 className="font-display-lg text-headline-lg md:text-headline-lg text-on-surface mb-4">{product.name}</h1>
          <p className="font-body-lg text-secondary font-bold text-2xl mb-8">${product.price}</p>
          
          <p className="font-body-md text-on-surface-variant leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Colors */}
          <div className="mb-8">
            <h3 className="font-label-caps text-label-caps tracking-widest text-on-surface mb-4">COLOR: <span className="text-on-surface-variant font-normal">{selectedColor}</span></h3>
            <div className="flex space-x-3">
              {product.colors && product.colors.map(color => (
                <button 
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border border-outline-variant ${selectedColor === color ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                  style={{ backgroundColor: color.toLowerCase().replace(' ', '') === 'midnightblue' ? '#191970' : color.toLowerCase() }}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-label-caps text-label-caps tracking-widest text-on-surface">SIZE: <span className="text-on-surface-variant font-normal">{selectedSize}</span></h3>
              <button className="font-label-caps text-[10px] tracking-widest text-on-surface underline">SIZE GUIDE</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.sizes && product.sizes.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 font-label-caps text-label-caps tracking-widest border transition-colors ${selectedSize === size ? 'border-primary bg-primary text-white' : 'border-outline-variant text-on-surface hover:border-primary'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button onClick={handleAddToCart} className="flex-1 bg-primary text-white font-label-caps text-label-caps tracking-widest py-4 hover:bg-on-surface-variant transition-colors">
              ADD TO CART
            </button>
            <button onClick={handleAddToCart} className="flex-1 bg-surface border border-primary text-primary font-label-caps text-label-caps tracking-widest py-4 hover:bg-surface-container-high transition-colors">
              BUY NOW
            </button>
            <button 
              onClick={() => toggleWishlist(product)} 
              className={`w-14 flex items-center justify-center border hover:border-error transition-colors ${isWishlisted ? 'border-error text-error' : 'border-outline-variant text-primary hover:text-error'}`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: isWishlisted ? "'FILL' 1, 'opsz' 20" : "'FILL' 0, 'opsz' 20" }}>favorite</span>
            </button>
          </div>

          {/* Details Accordions */}
          <div className="border-t border-outline-variant/30 divide-y divide-outline-variant/30">
            <details className="group py-6" open>
              <summary className="flex justify-between items-center font-label-caps text-label-caps tracking-widest cursor-pointer list-none">
                DETAILS & FEATURES
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="pt-4 font-body-md text-on-surface-variant">
                <ul className="list-disc pl-5 space-y-2">
                  {product.features && product.features.map((feat, i) => <li key={i}>{feat}</li>)}
                </ul>
              </div>
            </details>
            <details className="group py-6">
              <summary className="flex justify-between items-center font-label-caps text-label-caps tracking-widest cursor-pointer list-none">
                SHIPPING & RETURNS
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="pt-4 font-body-md text-on-surface-variant">
                <p>Complimentary express shipping on all orders. Returns accepted within 14 days of delivery for a full refund or exchange. Custom or altered items are final sale.</p>
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Recently Viewed */}
      {recentlyViewed && recentlyViewed.length > 1 && (
        <div className="mt-24">
          <h2 className="font-display-lg text-headline-md mb-8">Recently Viewed</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {recentlyViewed.filter(p => p.id !== product.id).slice(0, 4).map(p => (
              <ProductCard key={`recent-${p.id}`} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mt-24">
          <h2 className="font-display-lg text-headline-md mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {relatedProducts.map(p => (
              <ProductCard key={`related-${p.id}`} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
