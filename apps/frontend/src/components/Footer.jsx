import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full mt-section-gap bg-surface-container-low">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-section-gap max-w-max-width mx-auto">
        <div className="col-span-1 md:col-span-1">
          <Link className="font-display-lg text-headline-md text-primary mb-8 block" to="/">STYLESPHERE</Link>
          <p className="text-on-surface-variant text-body-md max-w-xs">Curating the future of fashion through architectural precision and minimalist aesthetics.</p>
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-label-caps text-label-caps tracking-widest mb-4">COLLECTIONS</span>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/womens">Women's</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/mens">Men's</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/atelier">The Atelier</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/new-arrivals">New Arrivals</Link>
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-label-caps text-label-caps tracking-widest mb-4">SERVICES</span>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/concierge">CONCIERGE</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/shipping">SHIPPING</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/returns">RETURNS</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/sustainability">SUSTAINABILITY</Link>
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-label-caps text-label-caps tracking-widest mb-4">FOLLOW</span>
          <a className="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">INSTAGRAM</a>
          <a className="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">VOGUE RUNWAY</a>
          <a className="text-on-surface-variant hover:text-primary transition-all duration-300" href="#">TIKTOK</a>
          <Link className="text-on-surface-variant hover:text-primary transition-all duration-300" to="/legal">LEGAL</Link>
        </div>
      </div>
      <div className="px-margin-desktop py-8 max-w-max-width mx-auto border-t border-outline-variant/30 text-center">
        <p className="font-body-md text-[10px] tracking-[0.2em] text-on-surface-variant">© {new Date().getFullYear()} STYLESPHERE. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;
