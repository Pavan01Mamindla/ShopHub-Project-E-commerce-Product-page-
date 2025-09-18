import React from 'react';

interface ColorSwatchProps {
  color: string;
  selected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  color,
  selected = false,
  onClick,
  size = 'md'
}) => {
  const colorMap: Record<string, string> = {
    black: 'bg-black',
    white: 'bg-white border-2 border-gray-300',
    red: 'bg-red-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    purple: 'bg-purple-500',
    pink: 'bg-pink-500',
    gray: 'bg-gray-500',
    brown: 'bg-amber-800',
    navy: 'bg-navy-900',
    silver: 'bg-gray-400',
    gold: 'bg-yellow-600',
    'rose-gold': 'bg-rose-400',
    tan: 'bg-amber-600',
    khaki: 'bg-yellow-700',
    'light-blue': 'bg-blue-300',
    terracotta: 'bg-orange-600',
    beige: 'bg-amber-100',
    wood: 'bg-amber-700',
    clear: 'bg-transparent border-2 border-gray-300'
  };

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <button
      onClick={onClick}
      className={`
        ${sizeClasses[size]} 
        ${colorMap[color] || 'bg-gray-300'} 
        rounded-full 
        cursor-pointer 
        transition-all 
        duration-200
        ${selected ? 'ring-2 ring-blue-500 ring-offset-2' : 'hover:scale-110'}
      `}
      title={color}
    />
  );
};