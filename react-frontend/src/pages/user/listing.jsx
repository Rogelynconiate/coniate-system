// src/pages/user/listing.jsx (Enhanced Black–Blue Gradient Theme)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../../components/ui/PrimaryButton';

// --- Car Data Array (6 items) ---
const carFeatures = [
  {
    model: 'Honda Civic',
    image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'A reliable and fuel-efficient sedan, perfect for daily commuting.',
    price: '$25,000'
  },
  {
    model: 'Tesla Model 3',
    image: 'https://images.pexels.com/photos/909907/pexels-photo-909907.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'The standard for electric performance and modern technology.',
    price: '$45,000'
  },
  {
    model: 'Ford Mustang GT',
    image: 'https://images.pexels.com/photos/337909/pexels-photo-337909.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'A classic American muscle car with thrilling power and a bold design.',
    price: '$58,000'
  },
  {
    model: 'Jeep Wrangler',
    image: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Ultimate off-road capability combined with a distinctive, rugged style.',
    price: '$42,000'
  },
  {
    model: 'BMW i8',
    image: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'A futuristic hybrid sports car that combines performance with sustainability.',
    price: '$85,000'
  },
  {
    model: 'Audi R8',
    image: 'https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'A sleek supercar with exceptional handling, speed, and luxury comfort.',
    price: '$142,000'
  },
];
// ----------------------

// Individual Car Card Component
const CarListingCard = ({ car, onOrderClick }) => (
  <div className="group relative bg-gradient-to-br from-black via-gray-900 to-blue-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-blue-500/50 hover:-translate-y-2 transition-all duration-500 border border-blue-800/30">
    <div className="overflow-hidden">
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-52 object-cover opacity-90 group-hover:opacity-100 transform group-hover:scale-110 transition-all duration-500"
      />
    </div>

    <div className="p-6 text-white relative z-10">
      <h3 className="text-2xl font-extrabold mb-2 tracking-wide bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
        {car.model}
      </h3>
      <p className="text-gray-300 leading-relaxed mb-5">{car.description}</p>

      <div className="flex justify-between items-center mt-auto pt-3 border-t border-blue-900/40">
        <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          {car.price}
        </span>
        <PrimaryButton
          text="Order Now"
          onClick={() => onOrderClick(car.model)}
          type="primary"
        />
      </div>
    </div>

    {/* Glow effect */}
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/10 to-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
  </div>
);

const ListingPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 3;
  const navigate = useNavigate();

  const handleOrder = (model) => {
    navigate(`/order?model=${encodeURIComponent(model)}`);
  };

  const filteredCars = carFeatures.filter((car) =>
    car.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-blue-950 py-16 px-6 lg:px-20 xl:px-32 text-white">
      {/* Page Title */}
      <div className="text-center mb-14">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent drop-shadow-lg">
          Available Cars
        </h1>
        <p className="text-gray-400 text-lg">Find your dream car from our exclusive selection</p>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-12">
        <div className="relative">
          <input
            type="text"
            placeholder="🔍  Search by Model (e.g., Tesla, Honda)"
            className="w-full p-4 pl-6 bg-gray-900/90 border border-blue-800/40 rounded-xl focus:ring-4 focus:ring-blue-700/40 focus:border-blue-500 text-lg text-white placeholder-gray-400 transition-all shadow-inner"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-4 text-gray-400 hover:text-blue-400 transition"
            >
              ✖
            </button>
          )}
        </div>
      </div>

      {/* Car Listing Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {currentCars.length > 0 ? (
          currentCars.map((car, index) => (
            <CarListingCard key={index} car={car} onOrderClick={handleOrder} />
          ))
        ) : (
          <p className="col-span-full text-center text-xl text-gray-400">
            No cars found matching “{searchTerm}”.
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-14 space-x-3">
          {[...Array(totalPages).keys()].map((number) => (
            <PrimaryButton
              key={number + 1}
              text={number + 1}
              onClick={() => paginate(number + 1)}
              type={currentPage === number + 1 ? 'primary' : 'outline'}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingPage;