import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MOCK_USER = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  memberSince: '2023',
};

const MOCK_ORDERS = [
  { id: 'ORD-7742', date: 'Oct 12, 2023', status: 'Delivered', total: '$1,250' },
  { id: 'ORD-8921', date: 'Nov 05, 2023', status: 'Processing', total: '$890' },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/auth');
  };

  return (
    <div className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop">
      <div className="mb-12 border-b border-outline-variant/30 pb-6 flex justify-between items-end">
        <div>
          <h1 className="font-display-lg text-display-lg md:text-display-lg mb-2">My Account</h1>
          <p className="font-body-md text-on-surface-variant">Welcome back, {MOCK_USER.name}</p>
        </div>
        <button onClick={handleLogout} className="font-label-caps text-label-caps tracking-widest text-on-surface underline hover:text-error transition-colors">
          SIGN OUT
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Sidebar Nav */}
        <div className="md:col-span-1 space-y-4">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`block w-full text-left font-label-caps text-label-caps tracking-widest py-3 border-b ${activeTab === 'orders' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-primary'}`}
          >
            ORDER HISTORY
          </button>
          <button 
            onClick={() => setActiveTab('details')}
            className={`block w-full text-left font-label-caps text-label-caps tracking-widest py-3 border-b ${activeTab === 'details' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-primary'}`}
          >
            ACCOUNT DETAILS
          </button>
          <button 
            onClick={() => setActiveTab('addresses')}
            className={`block w-full text-left font-label-caps text-label-caps tracking-widest py-3 border-b ${activeTab === 'addresses' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-primary'}`}
          >
            SAVED ADDRESSES
          </button>
        </div>

        {/* Content Area */}
        <div className="md:col-span-3">
          {activeTab === 'orders' && (
            <div>
              <h2 className="font-headline-md text-2xl mb-6">Order History</h2>
              {MOCK_ORDERS.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-outline-variant/30 font-label-caps text-[10px] text-on-surface-variant tracking-widest">
                        <th className="py-4 font-normal">ORDER NO.</th>
                        <th className="py-4 font-normal">DATE</th>
                        <th className="py-4 font-normal">STATUS</th>
                        <th className="py-4 font-normal">TOTAL</th>
                      </tr>
                    </thead>
                    <tbody className="font-body-md text-on-surface">
                      {MOCK_ORDERS.map(order => (
                        <tr key={order.id} className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                          <td className="py-6">{order.id}</td>
                          <td className="py-6">{order.date}</td>
                          <td className="py-6">
                            <span className={`px-3 py-1 text-[10px] uppercase tracking-widest rounded-full ${order.status === 'Delivered' ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container-high text-on-surface-variant'}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-6 font-semibold">{order.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="font-body-md text-on-surface-variant">You haven't placed any orders yet.</p>
              )}
            </div>
          )}

          {activeTab === 'details' && (
            <div>
              <h2 className="font-headline-md text-2xl mb-6">Account Details</h2>
              <div className="space-y-6 max-w-md">
                <div className="relative floating-label-input">
                  <input defaultValue={MOCK_USER.name} id="name" type="text" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                  <label htmlFor="name" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">FULL NAME</label>
                </div>
                <div className="relative floating-label-input">
                  <input defaultValue={MOCK_USER.email} id="email" type="email" placeholder=" " className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer" />
                  <label htmlFor="email" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">EMAIL ADDRESS</label>
                </div>
                <button className="bg-surface border border-primary text-primary font-label-caps text-label-caps tracking-widest py-3 px-8 hover:bg-surface-container-high transition-colors">
                  SAVE CHANGES
                </button>
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div>
              <h2 className="font-headline-md text-2xl mb-6">Saved Addresses</h2>
              <p className="font-body-md text-on-surface-variant mb-6">Manage your shipping and billing addresses.</p>
              
              <div className="border border-outline-variant/30 p-6 rounded-lg max-w-md">
                <h3 className="font-label-caps text-label-caps tracking-widest mb-4">DEFAULT SHIPPING</h3>
                <p className="font-body-md leading-relaxed text-on-surface">
                  {MOCK_USER.name}<br/>
                  123 Luxury Lane, Suite 400<br/>
                  New York, NY 10001<br/>
                  United States
                </p>
                <div className="mt-6 flex space-x-4">
                  <button className="font-label-caps text-[10px] tracking-widest underline">EDIT</button>
                  <button className="font-label-caps text-[10px] tracking-widest text-error underline">DELETE</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
