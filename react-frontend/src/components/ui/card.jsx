// src/components/ui/card.jsx - ENHANCED VERSION

import React from 'react';

const Card = ({ icon, title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group relative bg-gradient-to-br from-gray-900 to-gray-950 border border-blue-900/30 p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-2 hover:scale-105 transition-all duration-500 cursor-pointer overflow-hidden"
    >
      {/* Animated gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative z-10">
        {/* Icon with background glow */}
        <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-blue-600/10 rounded-xl text-5xl text-blue-400 group-hover:text-blue-300 group-hover:bg-blue-600/20 group-hover:scale-110 transition-all duration-500 group-hover:rotate-6">
          {icon}
        </div>

        {/* Title */}
        <h4 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors duration-300">
          {title}
        </h4>

        {/* Description */}
        <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
          {description}
        </p>
      </div>

      {/* Bottom accent line animation */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      
      {/* Corner glow effect */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      {/* Border glow on hover */}
      <div className="absolute inset-0 rounded-2xl border-2 border-blue-500/0 group-hover:border-blue-500/50 transition-all duration-500"></div>
    </div>
  );
};

export default Card;