import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import ProductCard from './ProductCard';

const RecommendationCarousel = ({ title, products }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      if (direction === 'left') {
        current.scrollBy({ left: -300, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: 300, behavior: 'smooth' });
      }
    }
  };

  if (!products || products.length === 0) return null;

  return (
    <div className="my-10 bg-brand-50 p-6 rounded-2xl border border-brand-100 relative">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="h-6 w-6 text-brand-500" />
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>

      <div className="relative group">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 z-10 bg-white shadow-md rounded-full p-2 text-gray-600 hover:text-brand-600 opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-4 snap-x hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map(product => (
            <div key={product._id} className="min-w-[280px] snap-start">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 z-10 bg-white shadow-md rounded-full p-2 text-gray-600 hover:text-brand-600 opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
};

export default RecommendationCarousel;
