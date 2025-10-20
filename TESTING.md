# Testing Guide for E-Commerce Frontend

This project includes comprehensive unit tests using **Jest** and **React Testing Library** following industry best practices.

## Testing Stack

- **Jest**: Testing framework
- **React Testing Library**: Component testing utilities
- **Jest DOM**: Custom matchers for DOM elements
- **User Event**: Realistic user interaction simulation

## Test Structure

### ProductCard Component Tests

The `ProductCard.test.tsx` file demonstrates comprehensive testing patterns:

#### 1. **Rendering Scenarios**
- ✅ Default props rendering
- ✅ Custom props rendering
- ✅ Product image attributes
- ✅ Price formatting
- ✅ Rating stars display
- ✅ Out of stock status

#### 2. **User Interactions**
- ✅ Card click handling
- ✅ Keyboard navigation (Enter/Space)
- ✅ Add to cart functionality
- ✅ Event propagation control
- ✅ Out of stock interaction prevention

#### 3. **Edge Cases**
- ✅ Null/undefined product handling
- ✅ Missing callback functions
- ✅ Zero rating handling
- ✅ Long product names
- ✅ High/zero prices

#### 4. **Conditional Rendering**
- ✅ Show/hide add to cart button
- ✅ Custom className application
- ✅ Out of stock state display

#### 5. **Accessibility**
- ✅ ARIA labels
- ✅ Keyboard accessibility
- ✅ Role attributes
- ✅ Alt text for images

## Key Testing Patterns Used

### 1. **Custom Render Helper**
```typescript
const renderProductCard = (props: Partial<ProductCardProps> = {}) => {
  const user = userEvent.setup();
  const finalProps = { ...defaultProps, ...props };
  return {
    user,
    ...render(<ProductCard {...finalProps} />),
  };
};
```

### 2. **Mock Setup and Cleanup**
```typescript
beforeEach(() => {
  mockOnProductClick = jest.fn();
  mockOnAddToCart = jest.fn();
  jest.clearAllMocks();
});
```

### 3. **User Event Simulation**
```typescript
const { user } = renderProductCard({ onProductClick: mockOnProductClick });
await user.click(productCard);
expect(mockOnProductClick).toHaveBeenCalledWith('prod_001');
```

### 4. **Accessibility Testing**
```typescript
expect(screen.getByLabelText('Add Pro Gaming Laptop X to cart')).toBeInTheDocument();
expect(screen.getByLabelText('Rating: 4.8 out of 5 stars')).toBeInTheDocument();
```

### 5. **Edge Case Handling**
```typescript
it('should render empty state when product is null', () => {
  renderProductCard({ product: null as any });
  expect(screen.getByTestId('product-card-empty')).toBeInTheDocument();
});
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Testing Best Practices Implemented

### 1. **Query Priority**
- Prefer `getByRole` over `getByTestId`
- Use semantic queries when possible
- Include accessible names and labels

### 2. **User-Centric Testing**
- Test behavior, not implementation
- Use realistic user interactions
- Focus on user experience

### 3. **Comprehensive Coverage**
- Happy path scenarios
- Error conditions
- Edge cases
- Accessibility requirements

### 4. **Maintainable Tests**
- Clear test descriptions
- Logical grouping with `describe`
- Reusable test utilities
- Proper setup and cleanup

### 5. **Realistic Test Data**
- Mock data that matches real API responses
- Various product states (in stock, out of stock)
- Different rating scenarios

## Test Coverage Goals

- **Statements**: >95%
- **Branches**: >90%
- **Functions**: >95%
- **Lines**: >95%

## Component Testing Checklist

When testing React components, ensure you cover:

- [ ] **Rendering**: Component renders without crashing
- [ ] **Props**: All prop combinations work correctly
- [ ] **Events**: User interactions trigger expected behaviors
- [ ] **State**: Component state changes are reflected in UI
- [ ] **Conditional Logic**: All rendering conditions are tested
- [ ] **Error Handling**: Graceful handling of invalid props/states
- [ ] **Accessibility**: ARIA attributes and keyboard navigation
- [ ] **Performance**: No unnecessary re-renders or expensive operations

## Mock Strategies

### 1. **Function Mocks**
```typescript
const mockCallback = jest.fn();
// Test implementation
expect(mockCallback).toHaveBeenCalledWith(expectedArgs);
```

### 2. **Module Mocks**
```typescript
jest.mock('../ProductCard', () => ({
  ProductCard: jest.fn(() => <div data-testid="mocked-product-card" />),
}));
```

### 3. **API Mocks**
```typescript
// For future API integration tests
jest.mock('../services/productService', () => ({
  fetchProducts: jest.fn(() => Promise.resolve(mockProducts)),
}));
```

This testing approach ensures robust, maintainable code that provides confidence in component behavior and user experience.