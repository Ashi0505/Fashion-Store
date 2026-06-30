import React from 'react';
import { Link } from 'react-router-dom';

const BRANDS = [
  "Nike", "Adidas", "Puma", "Levi's", "Calvin Klein", 
  "Tommy Hilfiger", "Louis Philippe", "Allen Solly", "Zara", "H&M", 
  "Uniqlo", "Converse", "New Balance", "Reebok", "Under Armour", 
  "Van Heusen", "Woodland", "US Polo", "Wrangler", "Lee"
];

const Brands = () => {
  return (
    <div className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop">
      <header className="mb-16 text-center">
        <h1 className="font-display-lg text-display-lg md:text-display-lg mb-4">Our Brands</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Explore our curated selection of premium fashion labels, each offering exceptional quality and unmistakable style.
        </p>
      </header>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {BRANDS.map((brand, idx) => (
          <Link 
            key={idx} 
            to={`/shop?brand=${encodeURIComponent(brand)}`}
            className="flex items-center justify-center p-8 border border-outline-variant/30 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors"
          >
            <span className="font-headline-md text-xl font-bold tracking-widest uppercase text-on-surface text-center">
              {brand}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Brands;
