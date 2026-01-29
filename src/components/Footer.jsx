import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-950 pt-20 pb-10 border-t border-gray-200 dark:border-white/5 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Company */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Company</h4>
            <ul className="space-y-4 text-gray-600 dark:text-gray-400">
              <li className="hover:text-primary cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Team</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Blog</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Services</h4>
            <ul className="space-y-4 text-gray-600 dark:text-gray-400">
              <li className="hover:text-secondary cursor-pointer transition-colors">Grocery</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">Food Delivery</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">Pharmacy</li>
              <li className="hover:text-secondary cursor-pointer transition-colors">Parcel</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Support</h4>
            <ul className="space-y-4 text-gray-600 dark:text-gray-400">
              <li className="hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">Help Center</li>
              <li className="hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">Legal</li>
              <li className="hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-600 dark:text-gray-400">
              <li>support@ecommnxt.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Commerce St, Tech City</li>
            </ul>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white text-gray-600 dark:text-gray-400 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 EcommNxt. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-secondary fill-secondary animate-pulse" />
            <span>for the future of commerce</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
