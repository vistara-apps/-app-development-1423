import React from 'react';
import { cn } from '../../utils/cn';

export const InputArea = ({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  className,
  ...props 
}) => {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
        {...props}
      />
    </div>
  );
};