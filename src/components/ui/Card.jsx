import React from 'react';
import { cn } from '../../utils/cn';

const cardVariants = {
  default: 'bg-surface border border-gray-200 shadow-card',
  elevated: 'bg-surface border border-gray-200 shadow-lg'
};

export const Card = ({ 
  variant = 'default', 
  className, 
  children, 
  ...props 
}) => {
  return (
    <div
      className={cn(
        'rounded-lg',
        cardVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};