import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';

export const NewArrivals: React.FC = () => {
  const { products, setFilters, scrollToSection } = useShop();

  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  const handleViewAll = () => {
    setFilters((prev) => ({ ...prev, sortBy: 'newest', category: 'All' }));
    scrollToSection('shop');
  };

  return (
    <section id="new-arrivals" className="py-20 sm:py-24 bg-white border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8] mb-3">
              <Sparkles className="w-3 h-3 text-[#A47E38]" />
              <span>Seasonal Runway</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141414]">
              Fresh In Store
            </h2>
            <p className="text-sm sm:text-base text-[#6B655D] mt-2 max-w-xl">
              Newly arrived festive silks, breathable summer co-ords, and regal evening ensembles curated for this season.
            </p>
          </div>

          <button
            onClick={handleViewAll}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141414] text-white hover:bg-[#2C2925] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer self-start md:self-auto"
            id="new-arrivals-view-all-btn"
          >
            <span>View All New Arrivals</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
          </button>
        </div>

        {/* 4 Featured Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} featured />
          ))}
        </div>

      </div>
    </section>
  );
};
