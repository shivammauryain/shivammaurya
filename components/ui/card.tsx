import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '',
  hover = false,
}) => {
  const hoverStyles = hover ? 'hover:shadow-lg hover:scale-[1.02] cursor-pointer' : '';
  
  return (
    <div 
      className={`bg-background border border-border rounded-xl p-6 shadow-sm transition-all duration-300 ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
};
