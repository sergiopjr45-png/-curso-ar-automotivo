import React from 'react';

interface TextProps {
  size?: 'sm' | 'base' | 'lg';
  color?: 'primary' | 'secondary' | 'danger' | 'success';
  className?: string;
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  size = 'base',
  color = 'primary',
  className = '',
  children,
}) => {
  const sizeStyles = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
  };

  const colorStyles = {
    primary: 'text-gray-900',
    secondary: 'text-gray-600',
    danger: 'text-red-600',
    success: 'text-green-600',
  };

  return (
    <p className={`${sizeStyles[size]} ${colorStyles[color]} ${className}`}>
      {children}
    </p>
  );
};
