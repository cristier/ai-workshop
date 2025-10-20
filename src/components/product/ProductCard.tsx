import React from 'react';
import type { ProductCardProps } from '@/types/product';

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onProductClick,
  onAddToCart,
  showAddToCart = true,
  className = '',
}) => {
  const handleProductClick = () => {
    if (onProductClick) {
      onProductClick(product.id);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart && product.inStock) {
      onAddToCart(product.id);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="text-warning" aria-hidden="true">
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="text-warning" aria-hidden="true">
          ☆
        </span>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="text-gray-300" aria-hidden="true">
          ☆
        </span>
      );
    }

    return stars;
  };

  if (!product) {
    return (
      <div 
        className="p-4 border border-gray-300 rounded-md bg-gray-50"
        data-testid="product-card-empty"
      >
        <p className="text-gray-500">Product not available</p>
      </div>
    );
  }

  return (
    <div
      className={`bg-white border border-gray-300 rounded-md p-4 hover:shadow-md transition-shadow cursor-pointer ${className}`}
      onClick={handleProductClick}
      data-testid="product-card"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleProductClick();
        }
      }}
    >
      <div className="aspect-w-1 aspect-h-1 mb-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-sm"
          loading="lazy"
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-medium text-gray-900 line-clamp-2">
          {product.name}
        </h3>

        <div className="flex items-center space-x-1">
          <div className="flex items-center" role="img" aria-label={`Rating: ${product.rating.average} out of 5 stars`}>
            {renderStars(product.rating.average)}
          </div>
          <span className="text-sm text-gray-500">
            ({product.rating.count})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </span>

          {!product.inStock && (
            <span className="text-sm font-medium text-red-600" data-testid="out-of-stock">
              Out of Stock
            </span>
          )}
        </div>

        {showAddToCart && (
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              product.inStock
                ? 'bg-primary text-white hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            data-testid="add-to-cart-button"
            aria-label={`Add ${product.name} to cart`}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        )}
      </div>
    </div>
  );
};