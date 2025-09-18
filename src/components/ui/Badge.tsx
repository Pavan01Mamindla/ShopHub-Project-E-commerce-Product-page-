import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'hot' | 'discount' | 'default';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default', 
  className = '' 
}) => {
  const baseClasses = 'px-2 py-1 text-xs font-semibold rounded-full';
  
  const variantClasses = {
    hot: 'bg-red-500 text-white',
    discount: 'bg-green-500 text-white',
    default: 'bg-gray-200 text-gray-800'
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};