'use client';

import React from 'react';

export const CategoryFilter: React.FC = () => {
  const categories = [
    'Laptops & Computers',
    'Smartphones',
    'Gaming Accessories', 
    'Audio Equipment',
    'Cameras & Photography',
    'Tablets',
    'Smartwatches',
    'Computing Components',
    'Networking Equipment'
  ];

  return (
    <div>
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
          <input
            id="all-products"
            type="checkbox"
            defaultChecked
            style={{ marginRight: '8px' }}
          />
          <label htmlFor="all-products" style={{ fontSize: '14px', fontWeight: '500', color: '#111827' }}>
            All Products
          </label>
          <span style={{ marginLeft: '8px', fontSize: '12px', color: '#6b7280' }}>(54)</span>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '16px' }}>
        {categories.map((category, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <input
              id={`category-${index}`}
              type="checkbox"
              style={{ marginRight: '8px' }}
            />
            <label 
              htmlFor={`category-${index}`} 
              style={{ 
                fontSize: '14px', 
                color: '#374151', 
                cursor: 'pointer'
              }}
            >
              {category}
            </label>
            <span style={{ marginLeft: '8px', fontSize: '12px', color: '#6b7280' }}>(6)</span>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '16px', marginTop: '16px' }}>
        <h4 style={{ fontSize: '14px', fontWeight: '500', color: '#111827', marginBottom: '12px' }}>
          Price Range
        </h4>
        {['Under $100', '$100 - $500', '$500 - $1000', 'Over $1000'].map((price, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <input
              id={`price-${index}`}
              type="checkbox"
              style={{ marginRight: '8px' }}
            />
            <label htmlFor={`price-${index}`} style={{ fontSize: '14px', color: '#374151' }}>
              {price}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};