import { Header } from "@/components/layout/Header";
import { SecondaryHeader } from "../components/layout/SecondaryHeader";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "../components/product/ProductGrid";
import { CategoryFilter } from "@/components/ui/CategoryFilter";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      
      {/* Secondary Header with Search */}
      <SecondaryHeader />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8 min-h-[600px]">
          {/* Left Sidebar - Category Filter */}
          <aside className="w-80 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Categories
              </h2>
              <CategoryFilter />
            </div>
          </aside>

          {/* Main Product Grid */}
          <section className="flex-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">All Products</h1>
                <span className="text-sm text-gray-500">54 products found</span>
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
