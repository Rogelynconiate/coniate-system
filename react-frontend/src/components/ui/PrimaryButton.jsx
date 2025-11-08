// src/components/ui/PrimaryButton.jsx - ENHANCED VERSION

import React from 'react';

const PrimaryButton = ({ text, onClick, type = 'primary' }) => {
  if (type === 'secondary') {
    return (
      <button 
        onClick={onClick}
        className="group relative inline-flex items-center justify-center gap-2 px-10 py-5 bg-white text-blue-900 text-lg font-bold rounded-full hover:bg-blue-50 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-white/30 overflow-hidden"
      >
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
        
        <span className="relative z-10">{text}</span>
        <span className="relative z-10 group-hover:translate-x-1 transition-transform">→</span>
      </button>
    );
  }
  
  return (
    <button 
      onClick={onClick}
      className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50 overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
      
      <span className="relative z-10">{text}</span>
      <span className="relative z-10 group-hover:translate-x-1 transition-transform">→</span>
    </button>
  );
};

export default PrimaryButton;