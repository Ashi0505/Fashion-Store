import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const Checkout = () => {
  const { cart } = useShop();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const total = subtotal;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2); // Proceed to payment
    } else {
      // Complete order
      alert('Order Placed Successfully! This is a demo.');
      navigate('/dashboard'); // Redirect to dashboard or order confirmation
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop">
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Checkout Flow */}
        <div className="flex-grow">
          <h1 className="font-display-lg text-display-lg md:text-display-lg mb-12">Checkout</h1>
          
          <form onSubmit={handleSubmit}>
            {/* Step 1: Shipping */}
            <div className={`mb-12 transition-opacity ${step !== 1 ? 'opacity-50 pointer-events-none' : ''}`}>
              <h2 className="font-headline-md text-2xl mb-6 flex items-center">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-label-caps text-sm mr-4">1</span>
                Shipping Information
              </h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative floating-label-input">
                    <input required disabled={step !== 1} id="firstName" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                    <label htmlFor="firstName" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">FIRST NAME</label>
                  </div>
                  <div className="relative floating-label-input">
                    <input required disabled={step !== 1} id="lastName" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                    <label htmlFor="lastName" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">LAST NAME</label>
                  </div>
                </div>
                <div className="relative floating-label-input">
                  <input required disabled={step !== 1} id="address" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                  <label htmlFor="address" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">ADDRESS</label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 relative floating-label-input">
                    <input required disabled={step !== 1} id="city" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                    <label htmlFor="city" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">CITY</label>
                  </div>
                  <div className="relative floating-label-input">
                    <input required disabled={step !== 1} id="zip" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                    <label htmlFor="zip" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">ZIP CODE</label>
                  </div>
                </div>
                {step === 1 && (
                  <button type="submit" className="bg-primary text-white font-label-caps text-label-caps tracking-widest py-4 px-12 mt-6 hover:bg-on-surface-variant transition-colors">
                    CONTINUE TO PAYMENT
                  </button>
                )}
              </div>
            </div>

            {/* Step 2: Payment */}
            <div className={`transition-opacity ${step !== 2 ? 'opacity-50 pointer-events-none' : ''}`}>
              <h2 className="font-headline-md text-2xl mb-6 flex items-center">
                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-label-caps text-sm mr-4">2</span>
                Payment Method
              </h2>
              <div className="space-y-6">
                <div className="relative floating-label-input">
                  <input required disabled={step !== 2} id="cardName" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                  <label htmlFor="cardName" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">NAME ON CARD</label>
                </div>
                <div className="relative floating-label-input">
                  <input required disabled={step !== 2} id="cardNumber" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                  <label htmlFor="cardNumber" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">CARD NUMBER</label>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="relative floating-label-input">
                    <input required disabled={step !== 2} id="exp" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                    <label htmlFor="exp" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">EXPIRY (MM/YY)</label>
                  </div>
                  <div className="relative floating-label-input">
                    <input required disabled={step !== 2} id="cvv" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                    <label htmlFor="cvv" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">CVV</label>
                  </div>
                </div>
                {step === 2 && (
                  <button type="submit" className="w-full bg-primary text-white font-label-caps text-label-caps tracking-widest py-4 mt-8 hover:bg-on-surface-variant transition-colors">
                    PLACE ORDER
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-[400px] flex-shrink-0">
          <div className="bg-surface-container-low p-8 rounded-lg border border-outline-variant/30 sticky top-32">
            <h2 className="font-headline-md text-xl mb-6 pb-4 border-b border-outline-variant/30">Order Summary</h2>
            
            <div className="space-y-6 mb-8 max-h-64 overflow-y-auto no-scrollbar pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-20 bg-surface-container flex-shrink-0 rounded overflow-hidden">
                    <img src={item.product.images ? item.product.images[0] : item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center flex-grow">
                    <h3 className="font-body-md text-on-surface font-semibold text-sm uppercase tracking-wider">{item.product.name}</h3>
                    <p className="font-label-caps text-[9px] text-on-surface-variant tracking-widest mt-1">
                      QTY: {item.quantity} | {item.size}
                    </p>
                  </div>
                  <div className="font-body-md text-secondary font-bold text-sm self-center">
                    ${(item.product.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 font-body-md border-t border-outline-variant/30 pt-6">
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
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
