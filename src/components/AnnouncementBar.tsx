import React from 'react';
import { MapPin, Phone, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AnnouncementBar: React.FC = () => {
  const { scrollToSection } = useShop();

  return (
    <div className="bg-[#141414] text-[#E8DFD5] text-xs font-medium py-2 px-4 border-b border-[#2A2724] relative z-40">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        {/* Store Location & Phone info */}
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <button
            onClick={() => scrollToSection('store-location')}
            className="flex items-center gap-1.5 hover:text-[#C5A059] transition-colors cursor-pointer"
            id="announcement-location-btn"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="truncate">Haibargaon, Daccapatty, Nagaon, Assam 782001</span>
          </button>
          
          <span className="hidden md:inline text-[#4A453E]">•</span>
          
          <a
            href="tel:09395503674"
            className="hidden md:flex items-center gap-1.5 hover:text-[#C5A059] transition-colors"
            id="announcement-phone-link"
          >
            <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>093955 03674</span>
          </a>
        </div>

        {/* Festive Banner & Promo */}
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-[#E6C887] font-semibold tracking-wide">
            <Sparkles className="w-3 h-3 text-[#C5A059] animate-pulse" />
            <span>Festive Season Edit Live</span>
          </span>
          <span className="text-[#9B948A] hidden lg:inline">| Use code <strong className="text-white bg-[#262422] px-1.5 py-0.5 rounded text-[11px] font-mono">SAYAR10</strong> for 10% Off</span>
        </div>
      </div>
    </div>
  );
};
