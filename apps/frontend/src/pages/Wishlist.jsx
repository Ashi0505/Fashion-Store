import React from 'react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist } = useShop();

  return (
    <div className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop">
      <header className="mb-16">
        <h1 className="font-display-lg text-display-lg md:text-display-lg mb-4">Your Wishlist</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
          {wishlist.length === 0 ? "You haven't saved any items yet." : `You have ${wishlist.length} items in your wishlist.`}
        </p>
      </header>

      {wishlist.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
