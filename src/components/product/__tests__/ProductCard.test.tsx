import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { ProductCard, type ProductCardProps, type Product } from '../ProductCard';

// Mock product data for testing
const mockProduct: Product = {
  id: 'prod_001',
  name: 'Pro Gaming Laptop X',
  price: 2499.99,
  image: 'https://example.com/laptop.jpg',
  rating: {
    average: 4.8,
    count: 150,
  },
  inStock: true,
};

const mockProductOutOfStock: Product = {
  ...mockProduct,
  id: 'prod_002',
  name: 'Out of Stock Product',
  inStock: false,
};

const mockProductLowRating: Product = {
  ...mockProduct,
  id: 'prod_003',
  name: 'Low Rating Product',
  rating: {
    average: 2.5,
    count: 25,
  },
};

// Default props for testing
const defaultProps: ProductCardProps = {
  product: mockProduct,
};

// Custom render helper for consistent setup
const renderProductCard = (props: Partial<ProductCardProps> = {}) => {
  const user = userEvent.setup();
  const finalProps = { ...defaultProps, ...props };
  return {
    user,
    ...render(<ProductCard {...finalProps} />),
  };
};

describe('ProductCard Component', () => {
  // Mock functions
  let mockOnProductClick: jest.Mock;
  let mockOnAddToCart: jest.Mock;

  beforeEach(() => {
    mockOnProductClick = jest.fn();
    mockOnAddToCart = jest.fn();
    
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('Rendering Scenarios', () => {
    it('should render correctly with default props', () => {
      renderProductCard();

      expect(screen.getByTestId('product-card')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /pro gaming laptop x/i })).toBeInTheDocument();
      expect(screen.getByText('Pro Gaming Laptop X')).toBeInTheDocument();
      expect(screen.getByText('$2,499.99')).toBeInTheDocument();
      expect(screen.getByText('(150)')).toBeInTheDocument();
      expect(screen.getByLabelText('Add Pro Gaming Laptop X to cart')).toBeInTheDocument();
    });

    it('should render correctly with custom props', () => {
      renderProductCard({
        product: mockProduct,
        onProductClick: mockOnProductClick,
        onAddToCart: mockOnAddToCart,
        showAddToCart: false,
        className: 'custom-class',
      });

      const productCard = screen.getByTestId('product-card');
      expect(productCard).toHaveClass('custom-class');
      expect(screen.queryByTestId('add-to-cart-button')).not.toBeInTheDocument();
    });

    it('should render product image with correct attributes', () => {
      renderProductCard();

      const image = screen.getByAltText('Pro Gaming Laptop X');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', 'https://example.com/laptop.jpg');
      expect(image).toHaveAttribute('loading', 'lazy');
    });

    it('should display formatted price correctly', () => {
      renderProductCard();

      expect(screen.getByText('$2,499.99')).toBeInTheDocument();
    });

    it('should render rating stars correctly', () => {
      renderProductCard();

      const ratingContainer = screen.getByLabelText('Rating: 4.8 out of 5 stars');
      expect(ratingContainer).toBeInTheDocument();

      // Check for star symbols (★ and ☆)
      const stars = ratingContainer.querySelectorAll('span[aria-hidden="true"]');
      expect(stars).toHaveLength(5);
    });

    it('should render rating stars correctly for different ratings', () => {
      renderProductCard({ product: mockProductLowRating });

      const ratingContainer = screen.getByLabelText('Rating: 2.5 out of 5 stars');
      expect(ratingContainer).toBeInTheDocument();
      expect(screen.getByText('(25)')).toBeInTheDocument();
    });

    it('should show out of stock status when product is not in stock', () => {
      renderProductCard({ product: mockProductOutOfStock });

      expect(screen.getByTestId('out-of-stock')).toBeInTheDocument();
      expect(screen.getByText('Out of Stock')).toBeInTheDocument();

      const addToCartButton = screen.getByTestId('add-to-cart-button');
      expect(addToCartButton).toBeDisabled();
      expect(addToCartButton).toHaveTextContent('Out of Stock');
    });
  });

  describe('User Interactions', () => {
    it('should call onProductClick when card is clicked', async () => {
      const { user } = renderProductCard({
        onProductClick: mockOnProductClick,
      });

      const productCard = screen.getByTestId('product-card');
      await user.click(productCard);

      expect(mockOnProductClick).toHaveBeenCalledTimes(1);
      expect(mockOnProductClick).toHaveBeenCalledWith('prod_001');
    });

    it('should call onProductClick when Enter key is pressed', async () => {
      const { user } = renderProductCard({
        onProductClick: mockOnProductClick,
      });

      const productCard = screen.getByTestId('product-card');
      productCard.focus();
      await user.keyboard('{Enter}');

      expect(mockOnProductClick).toHaveBeenCalledTimes(1);
      expect(mockOnProductClick).toHaveBeenCalledWith('prod_001');
    });

    it('should call onProductClick when Space key is pressed', async () => {
      const { user } = renderProductCard({
        onProductClick: mockOnProductClick,
      });

      const productCard = screen.getByTestId('product-card');
      productCard.focus();
      await user.keyboard(' ');

      expect(mockOnProductClick).toHaveBeenCalledTimes(1);
      expect(mockOnProductClick).toHaveBeenCalledWith('prod_001');
    });

    it('should call onAddToCart when add to cart button is clicked', async () => {
      const { user } = renderProductCard({
        onAddToCart: mockOnAddToCart,
      });

      const addToCartButton = screen.getByTestId('add-to-cart-button');
      await user.click(addToCartButton);

      expect(mockOnAddToCart).toHaveBeenCalledTimes(1);
      expect(mockOnAddToCart).toHaveBeenCalledWith('prod_001');
    });

    it('should not call onProductClick when add to cart button is clicked', async () => {
      const { user } = renderProductCard({
        onProductClick: mockOnProductClick,
        onAddToCart: mockOnAddToCart,
      });

      const addToCartButton = screen.getByTestId('add-to-cart-button');
      await user.click(addToCartButton);

      expect(mockOnAddToCart).toHaveBeenCalledTimes(1);
      expect(mockOnProductClick).not.toHaveBeenCalled();
    });

    it('should not call onAddToCart when product is out of stock', async () => {
      const { user } = renderProductCard({
        product: mockProductOutOfStock,
        onAddToCart: mockOnAddToCart,
      });

      const addToCartButton = screen.getByTestId('add-to-cart-button');
      await user.click(addToCartButton);

      expect(mockOnAddToCart).not.toHaveBeenCalled();
    });

    it('should handle keyboard navigation properly', async () => {
      const { user } = renderProductCard({
        onProductClick: mockOnProductClick,
      });

      const productCard = screen.getByTestId('product-card');
      
      // Test tabbing to the card
      await user.tab();
      expect(productCard).toHaveFocus();
    });
  });

  describe('Edge Cases', () => {
    it('should render empty state when product is undefined', () => {
      renderProductCard({ product: undefined as Product | undefined });

      expect(screen.getByTestId('product-card-empty')).toBeInTheDocument();
      expect(screen.getByText('Product not available')).toBeInTheDocument();
    });

    it('should not call onProductClick when callback is not provided', async () => {
      const { user } = renderProductCard({
        onProductClick: undefined,
      });

      const productCard = screen.getByTestId('product-card');
      
      // Should not throw error when clicking without callback
      await user.click(productCard);
      
      // No assertions needed, just ensuring no errors are thrown
    });

    it('should not call onAddToCart when callback is not provided', async () => {
      const { user } = renderProductCard({
        onAddToCart: undefined,
      });

      const addToCartButton = screen.getByTestId('add-to-cart-button');
      
      // Should not throw error when clicking without callback
      await user.click(addToCartButton);
      
      // No assertions needed, just ensuring no errors are thrown
    });

    it('should handle zero rating correctly', () => {
      const zeroRatingProduct: Product = {
        ...mockProduct,
        rating: { average: 0, count: 0 },
      };

      renderProductCard({ product: zeroRatingProduct });

      const ratingContainer = screen.getByLabelText('Rating: 0 out of 5 stars');
      expect(ratingContainer).toBeInTheDocument();
      expect(screen.getByText('(0)')).toBeInTheDocument();
    });

    it('should handle very long product names gracefully', () => {
      const longNameProduct: Product = {
        ...mockProduct,
        name: 'This is a very long product name that should be truncated or handled gracefully by the component to ensure proper layout and user experience',
      };

      renderProductCard({ product: longNameProduct });

      expect(screen.getByText(longNameProduct.name)).toBeInTheDocument();
    });

    it('should handle very high price correctly', () => {
      const highPriceProduct: Product = {
        ...mockProduct,
        price: 999999.99,
      };

      renderProductCard({ product: highPriceProduct });

      expect(screen.getByText('$999,999.99')).toBeInTheDocument();
    });

    it('should handle price of zero', () => {
      const freePriceProduct: Product = {
        ...mockProduct,
        price: 0,
      };

      renderProductCard({ product: freePriceProduct });

      expect(screen.getByText('$0.00')).toBeInTheDocument();
    });
  });

  describe('Conditional Rendering', () => {
    it('should not render add to cart button when showAddToCart is false', () => {
      renderProductCard({ showAddToCart: false });

      expect(screen.queryByTestId('add-to-cart-button')).not.toBeInTheDocument();
    });

    it('should render add to cart button by default', () => {
      renderProductCard();

      expect(screen.getByTestId('add-to-cart-button')).toBeInTheDocument();
    });

    it('should apply custom className when provided', () => {
      const customClass = 'my-custom-class';
      renderProductCard({ className: customClass });

      const productCard = screen.getByTestId('product-card');
      expect(productCard).toHaveClass(customClass);
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      renderProductCard();

      expect(screen.getByLabelText('Add Pro Gaming Laptop X to cart')).toBeInTheDocument();
      expect(screen.getByLabelText('Rating: 4.8 out of 5 stars')).toBeInTheDocument();
    });

    it('should be keyboard accessible', async () => {
      const { user } = renderProductCard({
        onProductClick: mockOnProductClick,
      });

      const productCard = screen.getByTestId('product-card');
      
      // Should be focusable
      await user.tab();
      expect(productCard).toHaveFocus();
      
      // Should respond to keyboard events
      await user.keyboard('{Enter}');
      expect(mockOnProductClick).toHaveBeenCalled();
    });

    it('should have proper role attributes', () => {
      renderProductCard();

      const productCard = screen.getByTestId('product-card');
      expect(productCard).toHaveAttribute('role', 'button');
      expect(productCard).toHaveAttribute('tabIndex', '0');
    });

    it('should have proper alt text for images', () => {
      renderProductCard();

      const image = screen.getByRole('img', { name: 'Pro Gaming Laptop X' });
      expect(image).toBeInTheDocument();
    });
  });
});