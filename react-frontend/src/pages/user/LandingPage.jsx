// src/pages/user/LandingPage.jsx - ENHANCED VERSION

import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';
import Navbar from '../../components/ui/navbar';
import PrimaryButton from '../../components/ui/PrimaryButton';
import Card from '../../components/ui/card';

const LandingPage = () => {
  const navigate = useNavigate();
  const handleExplore = () => {
    navigate('/listing');
  };

  const handleOrder = () => {
    navigate('/order');
  };

  const features = [
    {
      icon: '⚙️',
      title: 'High Performance',
      description:
        'Find cars optimized for speed, handling, and thrilling driving experiences.',
    },
    {
      icon: '🛡️',
      title: 'Safety Certified',
      description:
        'Browse only vehicles that meet the highest international safety standards.',
    },
    {
      icon: '🔌',
      title: 'Electric & Hybrid',
      description:
        'Explore our latest selection of eco-friendly electric and hybrid vehicles.',
    },
  ];

  return (
    <>
      {/* Navbar */}
      <Navbar handleOrder={handleOrder} />

      {/* Hero Section - ENHANCED */}
      <section
        className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 py-20 lg:px-20 xl:px-32 text-white text-center md:text-left overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(to bottom right, rgba(0,0,0,0.7), rgba(10,20,40,0.85)),
            url('https://i.etsystatic.com/41340875/r/il/67b5eb/4715093007/il_1080xN.4715093007_e4o3.jpg')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10 opacity-50 animate-pulse"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        
        <div className="w-full md:w-3/4 lg:w-2/3 z-10 space-y-6 relative">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-2xl">
            Your Journey Starts with a{' '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient">
              Better Car
            </span>
          </h2>
          <p className="text-gray-200 text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed drop-shadow-lg">
            Discover the perfect vehicle for your lifestyle. High quality, great prices, and easy online ordering.
          </p>
          <div className="mt-6">
            <PrimaryButton text="Explore Cars →" onClick={handleExplore} />
          </div>
        </div>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40 -z-10"></div>
      </section>

      {/* Features Section - ENHANCED */}
      <section id="features" className="relative w-full min-h-screen py-24 bg-gradient-to-b from-gray-950 via-black to-blue-950 text-white flex items-center overflow-hidden">
        {/* Decorative blur circles */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
        
        <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32 py-4 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Why Choose Our Cars
            </h3>
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
              Reliability, performance, and cutting-edge technology in every model.
            </p>
          </div>

          <div className="grid w-full md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                onClick={handleExplore}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - ENHANCED */}
      <section className="relative w-full min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-black text-white text-center flex flex-col justify-center items-center px-6 md:px-12 shadow-inner overflow-hidden">
        {/* Animated background circles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        </div>
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-blue-950/30 to-black/50"></div>

        <div className="max-w-3xl relative z-10 space-y-8">
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 drop-shadow-2xl">
            Ready to Find Your{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent">
              Dream Car?
            </span>
          </h3>
          <p className="mb-10 text-base md:text-lg text-blue-200 drop-shadow-lg">
            Start browsing our extensive catalog or place a custom order today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <PrimaryButton text="Explore All Models" onClick={handleExplore} type="secondary" />
            <button 
              onClick={handleOrder}
              className="px-10 py-5 bg-transparent border-2 border-white text-white text-lg font-bold rounded-full hover:bg-white hover:text-blue-900 transition-all duration-300 hover:scale-110 hover:shadow-2xl"
            >
              Custom Order
            </button>
          </div>
        </div>
      </section>

      {/* Footer - ENHANCED */}
      <footer className="relative w-full bg-black text-gray-400 text-center py-8 border-t border-blue-900/30 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/20 to-transparent"></div>
        <p className="text-sm relative z-10">
          &copy; 2025 MyBrand Car Company. All rights reserved.
        </p>
      </footer>
    </>
  );
};

export default LandingPage;