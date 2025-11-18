import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({ children, className = '', hover = false, onClick }: CardProps) {
  const hoverStyles = hover
    ? 'hover:border-cyan-500/50 transition-all cursor-pointer group'
    : '';

  return (
    <div
      onClick={onClick}
      className={`bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
