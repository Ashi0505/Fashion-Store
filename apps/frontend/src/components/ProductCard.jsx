import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';

const ProductCard = ({ product }) => {
  const { toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group flex flex-col relative"
    >
      <div className="relative aspect-[3/4] bg-surface-container-low mb-4 overflow-hidden rounded">
        {product.discount > 0 && (
          <div className="absolute top-4 left-4 z-10 bg-error text-white font-label-caps text-[9px] px-2 py-1 tracking-widest rounded-sm">
            SALE
          </div>
        )}
        <button 
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-surface/50 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <span className={`material-symbols-outlined text-[18px] ${isWishlisted ? 'text-error' : 'text-primary'}`} style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}>
            favorite
          </span>
        </button>
        <Link to={`/product/${product.id}`} className="absolute inset-0 block">
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            src={product.images && product.images.length > 0 ? product.images[0] : product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-opacity duration-500" 
          />
          {product.images && product.images.length > 1 && (
            <img 
              src={product.images[1]} 
              alt={`${product.name} alternate view`} 
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
            />
          )}
        </Link>
      </div>
      <div className="flex flex-col flex-1">
        <p className="font-label-caps text-[10px] text-on-surface-variant tracking-widest mb-1 uppercase">{product.brand || 'LUXURY'}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-body-md text-on-surface hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        <div className="mt-2 font-body-md">
          {product.discount > 0 ? (
            <div className="flex items-center gap-3">
              <span className="text-secondary font-bold">${(product.price * (1 - product.discount / 100)).toFixed(2)}</span>
              <span className="text-on-surface-variant line-through text-sm">${product.price.toFixed(2)}</span>
            </div>
          ) : (
            <span className="text-on-surface">${Number(product.price).toFixed(2)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
