import React from 'react';
import { Home, Key, TrendingUp, Users, Shield, Calculator } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Property Sales',
    description: 'Expert guidance through every step of buying or selling your property with market insights and negotiation expertise.'
  },
  {
    icon: Key,
    title: 'Property Management',
    description: 'Comprehensive property management services including tenant screening, maintenance, and rent collection.'
  },
  {
    icon: TrendingUp,
    title: 'Investment Advisory',
    description: 'Strategic investment advice to help you build wealth through smart real estate investments and market analysis.'
  },
  {
    icon: Users,
    title: 'Relocation Services',
    description: 'Seamless relocation assistance for individuals and corporations moving to new cities or countries.'
  },
  {
    icon: Shield,
    title: 'Legal Support',
    description: 'Professional legal assistance for contracts, title searches, and closing procedures to protect your interests.'
  },
  {
    icon: Calculator,
    title: 'Mortgage Consulting',
    description: 'Connect with top lenders and get the best financing options tailored to your financial situation.'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From buying and selling to investment advice, we provide comprehensive real estate services tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-2xl hover:bg-blue-50 transition-colors duration-300 group"
              >
                <div className="bg-blue-900 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                  <IconComponent size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;