import React, { useState, useEffect } from 'react';
import { ProductService } from '../services/ProductService';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    const fetchProducts = async () => {
      const data = await ProductService.getProducts();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <div className="pt-32 pb-section-gap max-w-max-width mx-auto px-margin-desktop">
      <h1 className="font-display-lg text-display-lg mb-12">Admin Dashboard</h1>
      
      <div className="bg-surface-container-lowest p-8 rounded-lg border border-outline-variant/30">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-headline-md text-2xl">Products Inventory</h2>
          <button className="bg-primary text-white font-label-caps text-label-caps tracking-widest py-2 px-6 hover:bg-on-surface-variant transition-colors">
            ADD PRODUCT
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/30 font-label-caps text-[10px] text-on-surface-variant tracking-widest">
                <th className="py-4 font-normal">ID</th>
                <th className="py-4 font-normal">NAME</th>
                <th className="py-4 font-normal">CATEGORY</th>
                <th className="py-4 font-normal">PRICE</th>
                <th className="py-4 font-normal">STOCK</th>
                <th className="py-4 font-normal text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="font-body-md text-on-surface">
              {products.map(product => (
                <tr key={product.id} className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
                  <td className="py-4">{product.id}</td>
                  <td className="py-4 font-semibold">{product.name}</td>
                  <td className="py-4">{product.category}</td>
                  <td className="py-4">${product.price}</td>
                  <td className="py-4">{product.stock || 10}</td>
                  <td className="py-4 text-right space-x-4">
                    <button className="text-[10px] font-label-caps tracking-widest underline">EDIT</button>
                    <button className="text-[10px] font-label-caps tracking-widest text-error underline">DELETE</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
