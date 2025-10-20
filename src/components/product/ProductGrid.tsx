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
      style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'box-shadow 0.2s ease',
        overflow: 'hidden',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: '100%',
          height: '192px',
          objectFit: 'cover'
        }}
      />
      <div style={{ padding: '16px' }}>
        <h3 style={{ 
          fontSize: '18px', 
          fontWeight: '600', 
          color: '#111827', 
          marginBottom: '8px',
          lineHeight: '1.4'
        }}>
          {product.name}
        </h3>
        <p style={{ 
          color: '#6b7280', 
          fontSize: '14px', 
          marginBottom: '12px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.description}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: '700', color: '#3b82f6' }}>
            ${product.price}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#6b7280' }}>
            <span style={{ color: '#fbbf24', marginRight: '4px' }}>★</span>
            {product.rating.average} ({product.rating.count})
          </div>
        </div>
        <div style={{ marginTop: '12px' }}>
          {product.inStock ? (
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Prevent triggering product click
                console.log(`Adding ${product.name} to cart`);
                // TODO: Implement cart functionality
              }}
              style={{
                width: '100%',
                backgroundColor: '#3b82f6',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease'
              }}
            >
              Add to Cart
            </button>
          ) : (
            <button style={{
              width: '100%',
              backgroundColor: '#d1d5db',
              color: '#6b7280',
              padding: '8px 16px',
              borderRadius: '6px',
              border: 'none',
              cursor: 'not-allowed'
            }}>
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
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px'
      }}>
        {/* Loading skeletons */}
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} style={{ animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}>
            <div style={{
              backgroundColor: '#e5e7eb',
              borderRadius: '6px',
              height: '256px',
              marginBottom: '16px'
            }}></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{
                height: '16px',
                backgroundColor: '#e5e7eb',
                borderRadius: '4px',
                width: '75%'
              }}></div>
              <div style={{
                height: '16px',
                backgroundColor: '#e5e7eb',
                borderRadius: '4px',
                width: '50%'
              }}></div>
              <div style={{
                height: '24px',
                backgroundColor: '#e5e7eb',
                borderRadius: '4px',
                width: '25%'
              }}></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 0' }}>
        <div style={{ color: '#6b7280', fontSize: '18px' }}>No products found</div>
        <p style={{ color: '#9ca3af', marginTop: '8px' }}>Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '24px'
    }}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
};