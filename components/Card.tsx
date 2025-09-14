import React from 'react';

interface CardProps {
  children: React.ReactNode;
  extraClasses?: string;
}

const Card: React.FC<CardProps> = ({ children, extraClasses = '' }) => {
  return (
    <div
      className={`bg-slate-800/40 backdrop-blur-md p-6 rounded-xl shadow-lg border border-slate-700/50 ${extraClasses}`}
    >
      {children}
    </div>
  );
};

export default Card;