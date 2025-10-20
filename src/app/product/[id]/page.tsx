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
      <div className="min-h-screen bg-gray-50">
        <Header />
        <SecondaryHeader />
        <main className="max-w-6xl mx-auto py-8 px-4">
          <div className="text-center py-16">
            <div className="text-lg text-gray-500">Loading product details...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <SecondaryHeader />
        <main className="max-w-6xl mx-auto py-8 px-4">
          <div className="text-center py-16">
            <div className="text-2xl text-gray-900 mb-4">
              Product Not Found
            </div>
            <div className="text-base text-gray-500 mb-8">
              The product you&rsquo;re looking for doesn&rsquo;t exist.
            </div>
            <button
              onClick={handleBackToProducts}
              className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-md border-none cursor-pointer text-base"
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
    <div className="min-h-screen bg-gray-50">
      <Header />
      <SecondaryHeader />
      
      <main className="max-w-6xl mx-auto py-8 px-4">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8">
          <div className="flex items-center text-sm text-gray-500">
            <button
              onClick={handleBackToProducts}
              className="bg-transparent border-none text-blue-500 cursor-pointer underline"
            >
              All Products
            </button>
            <span className="mx-2">{'>'}</span>
            <span>{product.name}</span>
          </div>
        </nav>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="flex gap-12 flex-wrap">
            {/* Product Image */}
            <div className="flex-1 min-w-[400px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg mb-4"
              />
              
              {/* Additional Product Images Placeholder */}
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((index) => (
                  <div
                    key={index}
                    className={`w-20 h-20 bg-gray-100 rounded cursor-pointer ${
                      index === 1 ? 'border-2 border-blue-500' : 'border border-gray-200'
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            {/* Product Information */}
            <div className="flex-1 min-w-[400px]">
              <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex mr-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={`text-xl ${
                        index < Math.floor(product.rating.average) ? 'text-yellow-400' : 'text-gray-200'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-gray-500 text-sm">
                  {product.rating.average} ({product.rating.count} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-500">
                  ${product.price}
                </span>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  product.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Description
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="block text-base font-medium text-gray-900 mb-2">
                  Quantity
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    className={`w-10 h-10 border border-gray-200 bg-white rounded text-lg ${
                      quantity > 1 ? 'cursor-pointer hover:bg-gray-50' : 'cursor-not-allowed opacity-50'
                    }`}
                  >
                    -
                  </button>
                  <span className="flex items-center justify-center w-15 h-10 border border-gray-200 bg-white rounded text-base">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= 10}
                    className={`w-10 h-10 border border-gray-200 bg-white rounded text-lg ${
                      quantity < 10 ? 'cursor-pointer hover:bg-gray-50' : 'cursor-not-allowed opacity-50'
                    }`}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-4 px-6 rounded-lg border-none text-lg font-semibold mb-4 ${
                  product.inStock 
                    ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {product.inStock ? `Add ${quantity} to Cart` : 'Out of Stock'}
              </button>

              {/* Additional Actions */}
              <div className="flex gap-3">
                <button className="flex-1 bg-white text-gray-700 py-3 px-4 rounded-md border border-gray-200 hover:bg-gray-50 cursor-pointer text-base">
                  Add to Wishlist
                </button>
                <button className="flex-1 bg-white text-gray-700 py-3 px-4 rounded-md border border-gray-200 hover:bg-gray-50 cursor-pointer text-base">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Specifications */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mt-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Specifications
          </h2>
          
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
            <div>
              <strong className="text-gray-900">Brand:</strong>
              <span className="ml-2 text-gray-500">TechBrand</span>
            </div>
            <div>
              <strong className="text-gray-900">Model:</strong>
              <span className="ml-2 text-gray-500">TB-{product.id}</span>
            </div>
            <div>
              <strong className="text-gray-900">Warranty:</strong>
              <span className="ml-2 text-gray-500">2 Years</span>
            </div>
            <div>
              <strong className="text-gray-900">Shipping:</strong>
              <span className="ml-2 text-gray-500">Free shipping on orders over $100</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}