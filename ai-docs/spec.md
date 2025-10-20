# E-Commerce Electronics Frontend - Technical Specification

## Project Overview
A desktop-only e-commerce frontend application for browsing and viewing electronic products, organized by categories. This is a Proof of Concept (PoC) with a 1-hour development timeline using Next.js and static JSON data sources.

## Product Categories & Data Structure
### Categories (9 total, 6 products each = 54 total products)
1. Computers
2. Tablets  
3. Cell Phones
4. Smart Watches
5. Mobile Accessories
6. Headphones
7. Speakers
8. TV & Video
9. Video Games & Consoles

### Product Data Schema
```json
{
  "id": "string",
  "name": "string",
  "category": "string",
  "price": "number",
  "rating": "number (1-5)",
  "reviewCount": "number",
  "description": "string",
  "images": ["array of image URLs"],
  "colors": ["array of available colors"] // Optional - not all products
  "sizes": ["array of available sizes"] // Optional - not all products
  "deliveryOptions": ["Standard", "Express", "Same Day"],
  "inStock": "boolean",
  "specifications": "object" // Optional - varies by category
}
```

## Application Architecture

### Technology Stack
- **Framework**: Next.js (React)
- **Styling**: Component library (Material-UI, Ant Design, or similar)
- **Data**: Static JSON files
- **Target**: Desktop-only
- **Routing**: Next.js App Router

### Page Structure
```
/
├── Home Page (/)
└── Product Detail (/product/[id])
```

## Layout Components

### Global Layout Elements
#### Header (Global)
- Company logo/branding
- Navigation elements

#### Secondary Header (Home & Product pages)
- **Left**: Logo/Brand
- **Center**: Search bar with search icon
- **Right**: Two icons
  - Shopping cart icon
  - User account icon

#### Footer (Global)
- Standard footer content
- Copyright, links, etc.

### Home Page Layout
```
┌─────────────────────────────────────────────────┐
│                   Header                        │
├─────────────────────────────────────────────────┤
│        │    🔍 Search     │  🛒  👤           │
├─────────────────────────────────────────────────┤
│        │                 │                    │
│ Left   │     Product     │                    │
│ Side   │      Grid       │                    │
│ Menu   │    (Main Area)  │                    │
│        │                 │                    │
├─────────────────────────────────────────────────┤
│                   Footer                        │
└─────────────────────────────────────────────────┘
```

#### Left Sidebar - Category Navigation
- **"All Products"** option (default selected)
- List of 9 categories
- **Multi-select functionality**
  - Users can select multiple categories
  - Visual indication of selected categories
  - Checkbox or toggle-style selection
- **Filter behavior**: Option A - Show only products from selected categories

#### Main Content Area - Product Grid
- Grid layout displaying products
- Product cards showing:
  - Product image (thumbnail)
  - Product name
  - Price
  - Rating (stars)
- **Click behavior**: Navigate to Product Detail page
- **Responsive grid**: Adjust columns based on available space

### Product Detail Page Layout
```
┌─────────────────────────────────────────────────────────────────┐
│                        Header                                   │
├─────────────────────────────────────────────────────────────────┤
│        │    🔍 Search     │  🛒  👤                           │
├─────────────────────────────────────────────────────────────────┤
│  Image    │    Selected   │         Product Info             │
│ Gallery   │     Image     │                                  │
│ (Col 1)   │   (Col 2)     │         (Col 3)                  │
│           │               │                                  │
├─────────────────────────────────────────────────────────────────┤
│                    Related Products                             │
│                   (Same Category)                               │
├─────────────────────────────────────────────────────────────────┤
│                        Footer                                   │
└─────────────────────────────────────────────────────────────────┘
```

#### Column 1: Image Gallery
- Vertical list/grid of all product images (3-5 images per product)
- Thumbnail images clickable
- Visual indication of selected image

#### Column 2: Main Image Display
- Large display of currently selected image
- Image should be high quality and detailed

#### Column 3: Product Information
**Primary Info Section:**
- Product name (large, prominent)
- Star rating display
- Number of reviews
- Price (prominent, formatted)
- Product description

**Divider Line**

**Product Options Section:**
- **Available Colors**: Color swatches or dropdown (when applicable)
- **Size Options**: Size selector (when applicable) 
- **Quantity Selector**: Input field with +/- buttons
- **Delivery Options**: 
  - Standard delivery
  - Express delivery  
  - Same day delivery (if available)

**Action Buttons:**
- Add to Cart (primary button)

#### Related Products Section
- Display products from the same category
- Grid layout similar to home page
- 4-6 related products recommended
- Same card design as home page grid

## User Interactions & Behavior

### Home Page Interactions
1. **Category Selection**:
   - Click categories in sidebar to filter products
   - Multi-select with visual feedback
   - "All Products" resets to show all 54 products
   - Product grid updates dynamically

2. **Product Selection**:
   - Click any product card to navigate to Product Detail page
   - Route: `/product/[productId]`

3. **Search Functionality**:
   - Search bar filters products by name/description
   - Real-time filtering or search on enter

### Product Detail Page Interactions
1. **Image Gallery**:
   - Click thumbnails to update main image display
   - Visual indication of selected image

2. **Product Configuration**:
   - Select color (updates main image if different color variants exist)
   - Select size/configuration options
   - Adjust quantity with +/- controls

3. **Navigation**:
   - Back button or breadcrumb navigation
   - Related product clicks navigate to their detail pages

## Data Management

### Static JSON Files Structure
```
/data/
├── categories.json          # Category definitions
├── products.json           # All product data
└── /images/               # Product images
    ├── /computers/
    ├── /tablets/
    └── ...
```

### State Management
- **Category Filter State**: Track selected categories on home page
- **Product Selection State**: Current product being viewed
- **Image Gallery State**: Currently selected image on product detail
- **Cart State**: Items added to cart (for future implementation)

## Component Architecture

### Reusable Components
- `ProductCard` - Used in both home grid and related products
- `CategoryFilter` - Sidebar category selection
- `SearchBar` - Header search functionality  
- `ImageGallery` - Product detail image selection
- `ProductInfo` - Product detail information display
- `RatingDisplay` - Star rating component
- `QuantitySelector` - Quantity input with controls

### Page Components
- `HomePage` - Main landing page layout
- `ProductDetailPage` - Individual product page layout
- `Header` - Global header component
- `SecondaryHeader` - Search and cart header
- `Footer` - Global footer component

## Development Priorities (1-Hour Timeline)

### Phase 1: Core Structure (20 min)
- Set up Next.js project with component library
- Create basic layout components (Header, Footer)
- Set up routing structure
- Create sample JSON data files

### Phase 2: Home Page (20 min)  
- Implement category sidebar with filtering
- Create product grid with ProductCard components
- Add basic search functionality
- Connect data flow from JSON to components

### Phase 3: Product Detail Page (15 min)
- Create three-column layout
- Implement image gallery functionality
- Display product information
- Add related products section

### Phase 4: Polish & Testing (5 min)
- Basic styling improvements
- Test navigation flow
- Verify all interactions work
- Quick bug fixes

## Technical Considerations

### Performance
- Use Next.js Image component for optimized images
- Implement lazy loading for product grids
- Consider pagination if 54 products cause performance issues

### Code Organization
- Use TypeScript for better development experience
- Create custom hooks for data fetching and filtering
- Implement proper component props interfaces

### Future Enhancements (Post-PoC)
- Shopping cart functionality
- User authentication
- Product search with advanced filters
- Mobile responsive design
- Backend API integration
- Payment processing

## File Structure
```
src/
├── app/
│   ├── page.tsx                    # Home page
│   ├── product/
│   │   └── [id]/
│   │       └── page.tsx           # Product detail page
│   └── layout.tsx                 # Root layout
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── SecondaryHeader.tsx
│   │   └── Footer.tsx
│   ├── product/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ImageGallery.tsx
│   │   └── ProductInfo.tsx
│   └── ui/
│       ├── CategoryFilter.tsx
│       ├── SearchBar.tsx
│       └── RatingDisplay.tsx
├── data/
│   ├── categories.json
│   └── products.json
├── types/
│   └── product.ts                 # TypeScript interfaces
└── utils/
    └── dataHelpers.ts            # Data filtering functions
```

This specification provides a complete roadmap for building the e-commerce electronics frontend within the one-hour timeline, focusing on desktop experience with a clean component library for rapid development.