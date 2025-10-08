import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin as LinkedIn, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold mb-4">
              Premium <span className="text-amber-500">Realty</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted partner in luxury real estate. We help you find the perfect property that matches your dreams and lifestyle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors duration-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors duration-300">
                <LinkedIn size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Home</a></li>
              <li><a href="#properties" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Properties</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Services</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">About Us</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Blog</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Property Sales</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Property Management</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Investment Advisory</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Relocation Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Legal Support</a></li>
              <li><a href="#" className="text-gray-300 hover:text-amber-500 transition-colors duration-300">Mortgage Consulting</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin size={16} className="text-amber-500 mr-3" />
                <span className="text-gray-300 text-sm">123 Luxury Ave, Suite 100, Karnataka<br />Beverly Hills, CA 90210</span>
              </div>
              <div className="flex items-center">
                <Phone size={16} className="text-amber-500 mr-3" />
                <span className="text-gray-300 text-sm">(+91) 82174 64429</span>
              </div>
              <div className="flex items-center">
                <Mail size={16} className="text-amber-500 mr-3" />
                <span className="text-gray-300 text-sm">info@premiumrealty.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2025 Premium Realty. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;