import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useShop();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping for luxury brand
  const total = subtotal + shipping;

  return (
    <div className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop">
      <header className="mb-12">
        <h1 className="font-display-lg text-display-lg md:text-display-lg mb-2">Shopping Bag</h1>
        <p className="font-body-md text-on-surface-variant">
          {cart.length === 0 ? 'Your bag is currently empty.' : `You have ${cart.length} item(s) in your bag.`}
        </p>
      </header>

      {cart.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-grow">
            <div className="hidden md:grid grid-cols-12 font-label-caps text-[10px] text-on-surface-variant tracking-widest border-b border-outline-variant/30 pb-4 mb-8">
              <div className="col-span-6">ITEM</div>
              <div className="col-span-2 text-center">PRICE</div>
              <div className="col-span-2 text-center">QUANTITY</div>
              <div className="col-span-2 text-right">TOTAL</div>
            </div>

            <div className="space-y-8">
              {cart.map(item => (
                <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b border-outline-variant/10 pb-8">
                  <div className="col-span-1 md:col-span-6 flex gap-6">
                    <Link to={`/product/${item.product.id}`} className="w-24 h-32 flex-shrink-0 bg-surface-container-low rounded overflow-hidden block">
                      <img src={item.product.images ? item.product.images[0] : item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex flex-col justify-center space-y-2">
                      <h3 className="font-body-md text-on-surface font-semibold uppercase tracking-wider">{item.product.name}</h3>
                      <p className="font-label-caps text-[10px] text-on-surface-variant tracking-widest">
                        COLOR: {item.color} | SIZE: {item.size}
                      </p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="font-label-caps text-[10px] tracking-widest text-error underline self-start mt-2"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                  
                  <div className="hidden md:block col-span-2 text-center font-body-md text-on-surface">
                    ${item.product.price.toLocaleString()}
                  </div>
                  
                  <div className="col-span-1 md:col-span-2 flex items-center md:justify-center border border-outline-variant/50 rounded max-w-[120px]">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'opsz' 20" }}>remove</span>
                    </button>
                    <span className="flex-1 text-center font-body-md">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'opsz' 20" }}>add</span>
                    </button>
                  </div>

                  <div className="col-span-1 md:col-span-2 text-left md:text-right font-body-md text-secondary font-bold">
                    ${(item.product.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-surface-container-lowest p-8 rounded-lg border border-outline-variant/30 sticky top-32">
              <h2 className="font-headline-md text-2xl mb-6 border-b border-outline-variant/30 pb-4">Order Summary</h2>
              
              <div className="space-y-4 font-body-md mb-8">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="text-on-surface">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="text-on-surface">Complimentary</span>
                </div>
                <div className="flex justify-between border-t border-outline-variant/30 pt-4 mt-4">
                  <span className="font-semibold text-on-surface">Total</span>
                  <span className="font-bold text-secondary text-xl">${total.toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-primary text-white font-label-caps text-label-caps tracking-widest py-4 hover:bg-on-surface-variant transition-colors"
              >
                PROCEED TO CHECKOUT
              </button>
              
              <p className="mt-6 font-label-caps text-[10px] tracking-widest text-center text-on-surface-variant leading-relaxed">
                TAXES AND DUTIES CALCULATED AT CHECKOUT.<br />
                ALL ORDERS QUALIFY FOR COMPLIMENTARY EXPRESS SHIPPING.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 border-y border-outline-variant/30">
          <p className="font-body-md text-on-surface-variant mb-8">Discover our latest collections to find your new favorites.</p>
          <Link to="/collections" className="inline-block bg-primary text-white font-label-caps text-label-caps tracking-widest py-4 px-12 hover:bg-on-surface-variant transition-colors">
            SHOP NOW
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
