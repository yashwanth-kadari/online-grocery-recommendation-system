import React from 'react';
import { Package } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 mt-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-brand-600 font-bold text-xl">
          <Package className="h-6 w-6" />
          FreshCart
        </div>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} FreshCart Online Grocery. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
