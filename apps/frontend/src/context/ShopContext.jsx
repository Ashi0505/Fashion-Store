import React, { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('stylesphere_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('stylesphere_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('stylesphere_recent');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('stylesphere_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('stylesphere_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('stylesphere_recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  };

  const addToCart = (product, quantity = 1, size, color) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.size === size && item.color === color);
      if (existing) {
        return prev.map(item => 
          item === existing ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity, size, color, id: Date.now() }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) return removeFromCart(id);
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const addRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  };

  return (
    <ShopContext.Provider value={{
      wishlist,
      toggleWishlist,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      recentlyViewed,
      addRecentlyViewed
    }}>
      {children}
    </ShopContext.Provider>
  );
};
