import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart, wishlist } = useShop();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed w-full top-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 py-4 shadow-sm' 
            : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-max-width mx-auto px-margin-desktop flex items-center justify-between">
          <div className="flex-1 hidden md:flex items-center gap-8">
            {['Collections', 'Womens', 'Mens'].map((item) => (
              <Link 
                key={item} 
                to={`/${item.toLowerCase()}`}
                className="font-label-caps text-label-caps tracking-widest hover:opacity-60 transition-opacity relative group"
              >
                {item.toUpperCase()}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="flex-1 flex md:justify-center">
            <Link to="/" className="font-display-lg text-display-lg md:text-[32px] tracking-tighter text-primary">
              STYLESPHERE
            </Link>
          </div>

          <div className="flex-1 flex justify-end items-center gap-6">
            <button className="material-symbols-outlined text-primary hover:scale-110 transition-transform">search</button>
            <Link to="/wishlist" className="relative material-symbols-outlined text-primary hover:scale-110 transition-transform" data-icon="favorite">
              favorite
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-secondary text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">{wishlist.length}</span>
              )}
            </Link>
            <Link to="/cart" className="relative material-symbols-outlined text-primary hover:scale-110 transition-transform" data-icon="shopping_bag">
              shopping_bag
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-secondary text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">
                  {cart.reduce((a,c) => a + c.quantity, 0)}
                </span>
              )}
            </Link>
            <Link to="/dashboard" className="material-symbols-outlined text-primary hover:scale-110 transition-transform hidden md:block" data-icon="person">person</Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden material-symbols-outlined text-primary">
              {menuOpen ? 'close' : 'menu'}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-surface md:hidden pt-24 px-8 overflow-y-auto"
          >
            <div className="flex flex-col space-y-8 mt-12">
              {['Collections', 'Womens', 'Mens', 'Accessories', 'Brands', 'Dashboard', 'Editorial'].map((item) => (
                <Link 
                  key={item} 
                  to={`/${item.toLowerCase()}`}
                  className="font-display-lg text-4xl text-primary"
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
