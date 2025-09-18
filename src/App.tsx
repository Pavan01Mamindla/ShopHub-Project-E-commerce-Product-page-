import React from 'react';
import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ProductGrid } from './components/product/ProductGrid';
import { Pagination } from './components/ui/Pagination';
import { Footer } from './components/layout/Footer';
import { useFilters } from './hooks/useFilters';
import { mockProducts } from './data/mockProducts';
import { ChevronDown } from 'lucide-react';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedColors, setSelectedColors] = useState<Record<number, string>>({});
  
  const {
    filters,
    updateFilters,
    updateSort,
    filteredProducts,
    totalProducts,
    currentPage,
    totalPages,
    setCurrentPage
  } = useFilters(mockProducts);

  const handleColorSelect = (productId: number, color: string) => {
    setSelectedColors(prev => ({
      ...prev,
      [productId]: prev[productId] === color ? '' : color
    }));
  };

  const handleSortChange = (value: string) => {
    const [sortBy, sortOrder] = value.split('-') as [any, 'asc' | 'desc'];
    updateSort(sortBy, sortOrder);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      
      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          filters={filters}
          onFiltersChange={updateFilters}
        />
        
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Products</h1>
              <p className="text-gray-600">
                Showing {filteredProducts.length} of {totalProducts} products
              </p>
            </div>
            
            {/* Sort Dropdown */}
            <div className="mt-4 sm:mt-0">
              <div className="relative">
                <select
                  onChange={(e) => handleSortChange(e.target.value)}
                  value={`${filters.sortBy}-${filters.sortOrder}`}
                  className="appearance-none bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="popularity-desc">Most Popular</option>
                  <option value="popularity-asc">Least Popular</option>
                </select>
                <ChevronDown size={16} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <ProductGrid
            products={filteredProducts}
            selectedColors={selectedColors}
            onColorSelect={handleColorSelect}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </main>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
