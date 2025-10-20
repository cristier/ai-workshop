'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { SecondaryHeader } from '@/components/layout/SecondaryHeader';
import { Footer } from '@/components/layout/Footer';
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

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const productId = params.id as string;
    const foundProduct = productsData.find(p => p.id === productId) as Product | undefined;
    
    if (foundProduct) {
      setProduct(foundProduct);
    }
    setLoading(false);
  }, [params.id]);

  const handleBackToProducts = () => {
    router.push('/');
  };

  const handleAddToCart = () => {
    console.log(`Adding ${quantity} of ${product?.name} to cart`);
    // TODO: Implement cart functionality
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
        <Header />
        <SecondaryHeader />
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
          <div style={{ textAlign: 'center', padding: '64px 0' }}>
            <div style={{ fontSize: '18px', color: '#6b7280' }}>Loading product details...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
        <Header />
        <SecondaryHeader />
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
          <div style={{ textAlign: 'center', padding: '64px 0' }}>
            <div style={{ fontSize: '24px', color: '#111827', marginBottom: '16px' }}>
              Product Not Found
            </div>
            <div style={{ fontSize: '16px', color: '#6b7280', marginBottom: '32px' }}>
              The product you&rsquo;re looking for doesn&rsquo;t exist.
            </div>
            <button
              onClick={handleBackToProducts}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              Back to Products
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <Header />
      <SecondaryHeader />
      
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
        {/* Breadcrumb Navigation */}
        <nav style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: '14px', color: '#6b7280' }}>
            <button
              onClick={handleBackToProducts}
              style={{
                background: 'none',
                border: 'none',
                color: '#3b82f6',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              All Products
            </button>
            <span style={{ margin: '0 8px' }}>{'>'}</span>
            <span>{product.name}</span>
          </div>
        </nav>

        {/* Product Details */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e5e7eb',
          padding: '32px'
        }}>
          <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
            {/* Product Image */}
            <div style={{ flex: '1', minWidth: '400px' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '400px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  marginBottom: '16px'
                }}
              />
              
              {/* Additional Product Images Placeholder */}
              <div style={{ display: 'flex', gap: '8px' }}>
                {[1, 2, 3, 4].map((index) => (
                  <div
                    key={index}
                    style={{
                      width: '80px',
                      height: '80px',
                      backgroundColor: '#f3f4f6',
                      borderRadius: '4px',
                      border: index === 1 ? '2px solid #3b82f6' : '1px solid #e5e7eb',
                      cursor: 'pointer'
                    }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Product Information */}
            <div style={{ flex: '1', minWidth: '400px' }}>
              <h1 style={{
                fontSize: '32px',
                fontWeight: '700',
                color: '#111827',
                marginBottom: '16px',
                lineHeight: '1.2'
              }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ display: 'flex', marginRight: '8px' }}>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      style={{
                        color: index < Math.floor(product.rating.average) ? '#fbbf24' : '#e5e7eb',
                        fontSize: '20px'
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span style={{ color: '#6b7280', fontSize: '14px' }}>
                  {product.rating.average} ({product.rating.count} reviews)
                </span>
              </div>

              {/* Price */}
              <div style={{ marginBottom: '24px' }}>
                <span style={{
                  fontSize: '36px',
                  fontWeight: '700',
                  color: '#3b82f6'
                }}>
                  ${product.price}
                </span>
              </div>

              {/* Stock Status */}
              <div style={{ marginBottom: '24px' }}>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '500',
                  backgroundColor: product.inStock ? '#dcfce7' : '#fee2e2',
                  color: product.inStock ? '#166534' : '#991b1b'
                }}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              {/* Description */}
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#111827',
                  marginBottom: '12px'
                }}>
                  Description
                </h3>
                <p style={{
                  color: '#6b7280',
                  fontSize: '16px',
                  lineHeight: '1.6'
                }}>
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              <div style={{ marginBottom: '32px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '16px',
                  fontWeight: '500',
                  color: '#111827',
                  marginBottom: '8px'
                }}>
                  Quantity
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    style={{
                      width: '40px',
                      height: '40px',
                      border: '1px solid #e5e7eb',
                      backgroundColor: 'white',
                      cursor: quantity > 1 ? 'pointer' : 'not-allowed',
                      borderRadius: '4px',
                      fontSize: '18px'
                    }}
                  >
                    -
                  </button>
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '60px',
                    height: '40px',
                    border: '1px solid #e5e7eb',
                    backgroundColor: 'white',
                    borderRadius: '4px',
                    fontSize: '16px'
                  }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= 10}
                    style={{
                      width: '40px',
                      height: '40px',
                      border: '1px solid #e5e7eb',
                      backgroundColor: 'white',
                      cursor: quantity < 10 ? 'pointer' : 'not-allowed',
                      borderRadius: '4px',
                      fontSize: '18px'
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                style={{
                  width: '100%',
                  backgroundColor: product.inStock ? '#3b82f6' : '#d1d5db',
                  color: product.inStock ? 'white' : '#6b7280',
                  padding: '16px 24px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: product.inStock ? 'pointer' : 'not-allowed',
                  fontSize: '18px',
                  fontWeight: '600',
                  marginBottom: '16px'
                }}
              >
                {product.inStock ? `Add ${quantity} to Cart` : 'Out of Stock'}
              </button>

              {/* Additional Actions */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{
                  flex: 1,
                  backgroundColor: 'white',
                  color: '#374151',
                  padding: '12px 16px',
                  borderRadius: '6px',
                  border: '1px solid #e5e7eb',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}>
                  Add to Wishlist
                </button>
                <button style={{
                  flex: 1,
                  backgroundColor: 'white',
                  color: '#374151',
                  padding: '12px 16px',
                  borderRadius: '6px',
                  border: '1px solid #e5e7eb',
                  cursor: 'pointer',
                  fontSize: '16px'
                }}>
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Specifications */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e5e7eb',
          padding: '32px',
          marginTop: '24px'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '24px'
          }}>
            Specifications
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            <div>
              <strong style={{ color: '#111827' }}>Brand:</strong>
              <span style={{ marginLeft: '8px', color: '#6b7280' }}>TechBrand</span>
            </div>
            <div>
              <strong style={{ color: '#111827' }}>Model:</strong>
              <span style={{ marginLeft: '8px', color: '#6b7280' }}>TB-{product.id}</span>
            </div>
            <div>
              <strong style={{ color: '#111827' }}>Warranty:</strong>
              <span style={{ marginLeft: '8px', color: '#6b7280' }}>2 Years</span>
            </div>
            <div>
              <strong style={{ color: '#111827' }}>Shipping:</strong>
              <span style={{ marginLeft: '8px', color: '#6b7280' }}>Free shipping on orders over $100</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}