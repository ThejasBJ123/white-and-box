import React from 'react';
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';

interface PropertyCardProps {
  id: number;
  image: string;
  price: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  status: string;
  isFeatured?: boolean;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  image,
  price,
  title,
  location,
  beds,
  baths,
  sqft,
  status,
  isFeatured = false
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            status === 'For Sale' ? 'bg-green-500 text-white' : 
            status === 'For Rent' ? 'bg-blue-500 text-white' : 
            'bg-yellow-500 text-white'
          }`}>
            {status}
          </span>
        </div>
        {isFeatured && (
          <div className="absolute top-4 right-4">
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Featured
            </span>
          </div>
        )}
        <button className="absolute bottom-4 right-4 bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all duration-200">
          <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-2">{title}</h3>
          <span className="text-2xl font-bold text-blue-600 ml-4">{price}</span>
        </div>
        
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        
        <div className="flex justify-between items-center text-gray-600 mb-6">
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-1" />
            <span className="text-sm font-medium">{beds} beds</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-1" />
            <span className="text-sm font-medium">{baths} baths</span>
          </div>
          <div className="flex items-center">
            <Square className="h-4 w-4 mr-1" />
            <span className="text-sm font-medium">{sqft.toLocaleString()} sqft</span>
          </div>
        </div>
        
        <button className="w-full bg-gray-100 text-gray-800 py-3 px-6 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200 font-medium">
          View Details
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;