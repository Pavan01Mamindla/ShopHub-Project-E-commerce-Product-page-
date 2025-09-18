import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../../types/product';
import { Badge } from '../ui/Badge';
import { Rating } from '../ui/Rating';
import { ColorSwatch } from '../ui/ColorSwatch';

interface ProductCardProps {
  product: Product;
  selectedColor?: string;
  onColorSelect?: (color: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  selectedColor,
  onColorSelect
}) => {
  const getColorBackground = (color: string) => {
    const colorMap: Record<string, string> = {
      black: 'bg-black',
      white: 'bg-white',
      red: 'bg-red-100',
      blue: 'bg-blue-100',
      green: 'bg-green-100',
      yellow: 'bg-yellow-100',
      purple: 'bg-purple-100',
      pink: 'bg-pink-100',
      gray: 'bg-gray-100',
      brown: 'bg-amber-100',
      navy: 'bg-blue-900',
      silver: 'bg-gray-200'
    };
    return colorMap[color] || 'bg-white';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 group">
      {/* Image Container */}
      <div className={`relative aspect-square overflow-hidden ${
        selectedColor ? getColorBackground(selectedColor) : 'bg-gray-50'
      }`}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isHot && (
            <Badge variant="hot">HOT</Badge>
          )}
          {product.discountPercent && (
            <Badge variant="discount">-{product.discountPercent}%</Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <Heart size={16} className="text-gray-600" />
          </button>
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <ShoppingCart size={16} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 cursor-pointer">
          {product.name}
        </h3>

        {/* Rating */}
        <Rating 
          value={product.ratingValue} 
          count={product.ratingCount} 
          className="mb-3"
        />

        {/* Colors */}
        {product.colors.length > 0 && (
          <div className="flex items-center gap-1 mb-3">
            {product.colors.slice(0, 4).map((color) => (
              <ColorSwatch
                key={color}
                color={color}
                selected={selectedColor === color}
                onClick={() => onColorSelect?.(color)}
                size="sm"
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-500 ml-1">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2">
          {product.discountPrice ? (
            <>
              <span className="text-lg font-semibold text-gray-900">
                ${product.discountPrice}
              </span>
              <span className="text-sm text-gray-500 line-through">
                ${product.price}
              </span>
            </>
          ) : (
            <span className="text-lg font-semibold text-gray-900">
              ${product.price}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};