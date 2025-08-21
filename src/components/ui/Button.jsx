import React from 'react';
import { cn } from '../../utils/cn';

const buttonVariants = {
  primary: 'bg-primary text-white hover:bg-blue-600 shadow-sm',
  secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300',
  destructive: 'bg-red-600 text-white hover:bg-red-700 shadow-sm'
};

export const Button = ({ 
  variant = 'primary', 
  className, 
  disabled,
  children, 
  ...props 
}) => {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
        buttonVariants[variant],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};