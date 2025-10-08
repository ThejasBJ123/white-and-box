import React from 'react';
import { Award, Users, MapPin, Clock } from 'lucide-react';

const stats = [
  { icon: Award, value: '25+', label: 'Years Experience' },
  { icon: Users, value: '5,000+', label: 'Happy Clients' },
  { icon: MapPin, value: '50+', label: 'Cities Served' },
  { icon: Clock, value: '24/7', label: 'Support Available' }
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              About <span className="text-amber-500">Premium Realty</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              For over two decades, Premium Realty has been the trusted name in luxury real estate. 
              We combine deep market knowledge with personalized service to deliver exceptional results for our clients.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team of certified professionals is committed to understanding your unique needs and 
              providing solutions that exceed your expectations. Whether you're buying, selling, or investing, 
              we're here to guide you every step of the way.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="bg-blue-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div className="text-2xl font-bold text-blue-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Real estate team"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-transparent to-transparent rounded-2xl"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Expert Team</h3>
              <p className="text-blue-100">Dedicated professionals at your service</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;