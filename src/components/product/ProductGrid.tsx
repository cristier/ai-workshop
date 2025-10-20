'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import productsData from '@/data/products.json';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  inStock: boolean;
  rating: {
    average: number;
    count: number;
  };
}

// Simple ProductCard component
const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const router = useRouter();

  const handleProductClick = () => {
    router.push(`/product/${product.id}`);
  };

  return (
    <div 
      onClick={handleProductClick}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden cursor-pointer"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-snug">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mb-3 overflow-hidden" style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {product.description}
        </p>
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold text-blue-500">
            ${product.price}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <span className="text-yellow-400 mr-1">★</span>
            {product.rating.average} ({product.rating.count})
          </div>
        </div>
        <div className="mt-3">
          {product.inStock ? (
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Prevent triggering product click
                console.log(`Adding ${product.name} to cart`);
                // TODO: Implement cart functionality
              }}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md border-none cursor-pointer transition-colors duration-200"
            >
              Add to Cart
            </button>
          ) : (
            <button className="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-md border-none cursor-not-allowed">
              Out of Stock
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const ProductGrid: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchProducts = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProducts(productsData as Product[]);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
        {/* Loading skeletons */}
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="bg-gray-200 rounded-md h-64 mb-4"></div>
            <div className="flex flex-col gap-2">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">No products found</div>
        <p className="text-gray-400 mt-2">Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
};