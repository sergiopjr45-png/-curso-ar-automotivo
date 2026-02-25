import React from 'react';

interface HeadingProps {
  level: 'h1' | 'h2' | 'h3' | 'h4';
  children: React.ReactNode;
  className?: string;
}

export const Heading: React.FC<HeadingProps> = ({ level: Level, children, className = '' }) => {
  const baseStyles = 'font-bold text-gray-900';

  const sizeStyles = {
    h1: 'text-4xl md:text-5xl lg:text-6xl leading-tight',
    h2: 'text-3xl md:text-4xl lg:text-5xl leading-snug',
    h3: 'text-2xl md:text-3xl leading-relaxed',
    h4: 'text-xl md:text-2xl',
  };

  return (
    <Level className={`${baseStyles} ${sizeStyles[level]} ${className}`}>
      {children}
    </Level>
  );
};
