import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';

const Hero = () => {
  const [searchType, setSearchType] = useState('buy');

  return (
    <section id="home" className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Find Your Dream <span className="text-amber-400">Home</span>
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Discover exceptional properties with our expert team. Your perfect home awaits.
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8 max-w-4xl mx-auto">
          {/* Search Tabs */}
          <div className="flex flex-wrap gap-4 mb-6">
            {['buy', 'rent', 'sell'].map((type) => (
              <button
                key={type}
                onClick={() => setSearchType(type)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                  searchType === type
                    ? 'bg-blue-900 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {/* Search Fields */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Location"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
              />
            </div>
            <div className="relative">
              <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700">
                <option>Property Type</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Condo</option>
                <option>Villa</option>
              </select>
            </div>
                  <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">
                ₹
              </span>
              <select className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700">
                <option>Price Range</option>
                <option>₹100k - ₹300k</option>
                <option>₹300k - ₹500k</option>
                <option>₹500k - ₹1M</option>
                <option>₹1M+</option>
              </select>
            </div>

            <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl">
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
          <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
            <div className="text-3xl font-bold text-amber-400 mb-2">1,500+</div>
            <div className="text-blue-100">Properties Sold</div>
          </div>
          <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
            <div className="text-3xl font-bold text-amber-400 mb-2">98%</div>
            <div className="text-blue-100">Client Satisfaction</div>
          </div>
          <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
            <div className="text-3xl font-bold text-amber-400 mb-2">25+</div>
            <div className="text-blue-100">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;