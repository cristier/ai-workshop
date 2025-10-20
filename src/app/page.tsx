import { Header } from "@/components/layout/Header";
import { SecondaryHeader } from "../components/layout/SecondaryHeader";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "../components/product/ProductGrid";
import { CategoryFilter } from "@/components/ui/CategoryFilter";

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      {/* Header */}
      <Header />
      
      {/* Secondary Header with Search */}
      <SecondaryHeader />

      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 16px' }}>
        <div style={{ display: 'flex', gap: '32px', minHeight: '600px' }}>
          {/* Left Sidebar - Category Filter */}
          <aside style={{ width: '300px', flexShrink: 0 }}>
            <div style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)', 
              border: '1px solid #e5e7eb', 
              padding: '24px' 
            }}>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '16px' }}>
                Categories
              </h2>
              <CategoryFilter />
            </div>
          </aside>

          {/* Main Product Grid */}
          <section style={{ flex: 1 }}>
            <div style={{ 
              backgroundColor: 'white', 
              borderRadius: '8px', 
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)', 
              border: '1px solid #e5e7eb', 
              padding: '24px' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#111827' }}>All Products</h1>
                <span style={{ fontSize: '14px', color: '#6b7280' }}>54 products found</span>
              </div>
              <ProductGrid />
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
