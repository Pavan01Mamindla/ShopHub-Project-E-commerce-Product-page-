import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { ColorSwatch } from '../ui/ColorSwatch';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    categories: string[];
    colors: string[];
    priceRange: [number, number];
  };
  onFiltersChange: (filters: any) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  filters,
  onFiltersChange
}) => {
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    colors: true,
    price: true
  });

  const categories = [
    'Electronics',
    'Clothing',
    'Home & Kitchen',
    'Sports & Outdoors',
    'Accessories',
    'Footwear',
    'Office Supplies',
    'Books',
    'Beauty',
    'Automotive'
  ];

  const colors = [
    'black', 'white', 'red', 'blue', 'green', 'yellow',
    'purple', 'pink', 'gray', 'brown', 'navy', 'silver'
  ];

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleCategoryChange = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    
    onFiltersChange({
      ...filters,
      categories: newCategories
    });
  };

  const handleColorChange = (color: string) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color];
    
    onFiltersChange({
      ...filters,
      colors: newColors
    });
  };

  const handlePriceChange = (min: number, max: number) => {
    onFiltersChange({
      ...filters,
      priceRange: [min, max] as [number, number]
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      categories: [],
      colors: [],
      priceRange: [0, 1000] as [number, number]
    });
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed md:static inset-y-0 left-0 z-50 w-80 bg-white shadow-lg md:shadow-none
        transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
        transition-transform duration-300 ease-in-out
        overflow-y-auto
      `}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={clearAllFilters}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                Clear All
              </button>
              <button
                onClick={onClose}
                className="md:hidden p-1 rounded-md text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('categories')}
              className="flex items-center justify-between w-full py-2 text-left"
            >
              <h3 className="font-medium text-gray-900">Categories</h3>
              {expandedSections.categories ? (
                <ChevronUp size={20} className="text-gray-400" />
              ) : (
                <ChevronDown size={20} className="text-gray-400" />
              )}
            </button>
            
            {expandedSections.categories && (
              <div className="mt-3 space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.categories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{category}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Colors */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('colors')}
              className="flex items-center justify-between w-full py-2 text-left"
            >
              <h3 className="font-medium text-gray-900">Colors</h3>
              {expandedSections.colors ? (
                <ChevronUp size={20} className="text-gray-400" />
              ) : (
                <ChevronDown size={20} className="text-gray-400" />
              )}
            </button>
            
            {expandedSections.colors && (
              <div className="mt-3 grid grid-cols-6 gap-2">
                {colors.map((color) => (
                  <ColorSwatch
                    key={color}
                    color={color}
                    selected={filters.colors.includes(color)}
                    onClick={() => handleColorChange(color)}
                    size="md"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <button
              onClick={() => toggleSection('price')}
              className="flex items-center justify-between w-full py-2 text-left"
            >
              <h3 className="font-medium text-gray-900">Price Range</h3>
              {expandedSections.price ? (
                <ChevronUp size={20} className="text-gray-400" />
              ) : (
                <ChevronDown size={20} className="text-gray-400" />
              )}
            </button>
            
            {expandedSections.price && (
              <div className="mt-3 space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceRange[0]}
                    onChange={(e) => handlePriceChange(Number(e.target.value), filters.priceRange[1])}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceRange[1]}
                    onChange={(e) => handlePriceChange(filters.priceRange[0], Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                
                <div className="space-y-2">
                  {[
                    { label: 'Under $25', min: 0, max: 25 },
                    { label: '$25 - $50', min: 25, max: 50 },
                    { label: '$50 - $100', min: 50, max: 100 },
                    { label: '$100 - $200', min: 100, max: 200 },
                    { label: 'Over $200', min: 200, max: 1000 }
                  ].map((range) => (
                    <button
                      key={range.label}
                      onClick={() => handlePriceChange(range.min, range.max)}
                      className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};