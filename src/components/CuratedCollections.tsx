import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { COLLECTIONS_DATA } from '../data/collections';
import { useShop } from '../context/ShopContext';

export const CuratedCollections: React.FC = () => {
  const { setFilters, scrollToSection } = useShop();

  const handleCollectionClick = (categoryKey: string) => {
    setFilters((prev) => ({
      ...prev,
      category: categoryKey === 'Ethnic' ? 'Ethnic' : categoryKey,
    }));
    scrollToSection('shop');
  };

  return (
    <section id="collections" className="py-20 sm:py-24 bg-white border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8] mb-3">
              <Sparkles className="w-3 h-3 text-[#A47E38]" />
              <span>Editorial Curations</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141414]">
              Curated Wardrobe Edits
            </h2>
            <p className="text-sm sm:text-base text-[#6B655D] mt-2 max-w-xl">
              Immerse yourself in our signature edits, from timeless hand-woven silk celebrations to crisp everyday linens.
            </p>
          </div>

          <button
            onClick={() => {
              setFilters((prev) => ({ ...prev, category: 'All' }));
              scrollToSection('shop');
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#141414] hover:text-[#A47E38] transition-colors group cursor-pointer self-start md:self-auto"
            id="collections-view-all-btn"
          >
            <span>View Full Catalogue</span>
            <ArrowUpRight className="w-4 h-4 text-[#A47E38] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Editorial Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS_DATA.map((col, idx) => (
            <div
              key={col.id}
              onClick={() => handleCollectionClick(col.categoryKey)}
              className="group relative rounded-2xl overflow-hidden bg-[#181716] shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-end aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4.5]"
              id={`collection-card-${col.id}`}
            >
              {/* Background Image with Zoom */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out brightness-90 group-hover:brightness-95"
                  loading="lazy"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300" />

              {/* Top Tag */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-black/50 text-[#E8DFD5] border border-white/15 backdrop-blur-md">
                  {col.categoryKey}
                </span>
              </div>

              {/* Bottom Details */}
              <div className="relative z-10 p-6 space-y-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs font-mono tracking-widest text-[#E6C887] uppercase">
                  {col.subtitle}
                </p>
                <h3 className="font-editorial text-2xl font-bold text-white leading-tight">
                  {col.title}
                </h3>
                <p className="text-xs text-[#D5CBC0] line-clamp-2 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">
                  {col.tagline}
                </p>

                {/* Animated Action Link */}
                <div className="pt-3 flex items-center gap-2 text-xs font-semibold text-white group-hover:text-[#C5A059] transition-colors">
                  <span className="tracking-wider uppercase">Explore {col.categoryKey}</span>
                  <div className="w-6 h-6 rounded-full bg-white/20 group-hover:bg-[#C5A059] group-hover:text-[#141414] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
