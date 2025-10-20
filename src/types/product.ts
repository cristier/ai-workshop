// Product types
export interface Product {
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

// Category types
export interface Category {
  id: string;
  name: string;
  slug: string;
}

// Component prop types
export interface ProductCardProps {
  product: Product;
  onProductClick?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  showAddToCart?: boolean;
  className?: string;
}

export interface CategoryFilterProps {
  selectedCategories?: string[];
  onCategoryChange?: (categoryIds: string[]) => void;
  showAllProducts?: boolean;
}

export interface ProductGridProps {
  products?: Product[];
  loading?: boolean;
}