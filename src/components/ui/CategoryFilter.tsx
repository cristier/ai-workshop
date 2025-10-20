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
      <div className="mb-4">
        <div className="flex items-center mb-3">
          <input
            id="all-products"
            type="checkbox"
            defaultChecked
            className="mr-2"
          />
          <label htmlFor="all-products" className="text-sm font-medium text-gray-900">
            All Products
          </label>
          <span className="ml-2 text-xs text-gray-500">(54)</span>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4">
        {categories.map((category, index) => (
          <div key={index} className="flex items-center mb-3">
            <input
              id={`category-${index}`}
              type="checkbox"
              className="mr-2"
            />
            <label 
              htmlFor={`category-${index}`} 
              className="text-sm text-gray-700 cursor-pointer"
            >
              {category}
            </label>
            <span className="ml-2 text-xs text-gray-500">(6)</span>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-4 mt-4">
        <h4 className="text-sm font-medium text-gray-900 mb-3">
          Price Range
        </h4>
        {['Under $100', '$100 - $500', '$500 - $1000', 'Over $1000'].map((price, index) => (
          <div key={index} className="flex items-center mb-2">
            <input
              id={`price-${index}`}
              type="checkbox"
              className="mr-2"
            />
            <label htmlFor={`price-${index}`} className="text-sm text-gray-700">
              {price}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};