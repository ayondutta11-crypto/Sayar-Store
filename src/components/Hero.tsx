import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, MapPin, Sparkles, ShieldCheck, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const HERO_SLIDES = [
  {
    id: 1,
    title: 'Style That Defines Your Story',
    subtitle: 'Contemporary Elegance & Timeless Heritage',
    description: 'Explore hand-selected Assamese silk blends, handcrafted Chanderi kurtas, tailored menswear, and celebratory ensembles for the entire family.',
    badge: 'NEW FESTIVE EDIT 2026',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=85',
    categoryTarget: 'Women',
    highlightTag: 'Mulberry & Chanderi Silks',
  },
  {
    id: 2,
    title: 'Refined Sartorial Menswear',
    subtitle: 'Pure Linen Shirts & Bandhgala Waistcoats',
    description: 'Bespoke cuts engineered for Assam’s climate. Breathable natural flax linen, royal brocade jackets, and structured formal wear.',
    badge: 'MENSWEAR COLLECTION',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1600&q=85',
    categoryTarget: 'Men',
    highlightTag: '100% Washed Linen',
  },
  {
    id: 3,
    title: 'Joyful Celebrations For Little Royals',
    subtitle: 'Gentle Kids Ethnic & Festive Wear',
    description: 'Skin-friendly brocade kurtas and feather-light organza lehengas designed for pure joy and unconstrained movement.',
    badge: 'KIDS FESTIVE 2026',
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1600&q=85',
    categoryTarget: 'Kids',
    highlightTag: 'Skin-Soft Cotton Linings',
  },
];

export const Hero: React.FC = () => {
  const { scrollToSection, setFilters } = useShop();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const handleShopClick = (cat: string) => {
    setFilters((prev) => ({ ...prev, category: cat }));
    scrollToSection('shop');
  };

  return (
    <section id="home" className="relative bg-[#181716] text-[#FAF7F2] overflow-hidden">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-70 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
            style={{ transition: 'opacity 1s ease-in-out, transform 8s ease-out' }}
          >
            <img
              src={s.image}
              alt={s.title}
              className="w-full h-full object-cover object-center filter brightness-90"
              loading={idx === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}

        {/* Multi-layer luxury gradients for perfect typography legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/70 to-transparent max-w-4xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-36">
        
        {/* Top Badges & Location Proof */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#C5A059]/20 text-[#E6C887] border border-[#C5A059]/40 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{slide.badge}</span>
          </span>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-black/40 text-[#E8DFD5] border border-white/10 backdrop-blur-md">
            <div className="flex text-[#F5B83D]">
              {[...Array(4)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-current" />
              ))}
              <Star className="w-3 h-3 fill-current opacity-70" />
            </div>
            <span className="font-bold text-white">3.8 / 5</span>
            <span className="text-[#AFA79B]">(971 Reviews)</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs text-[#D8CEBE] bg-black/30 border border-white/10 backdrop-blur-md">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Haibargaon, Nagaon</span>
          </div>
        </div>

        {/* Main Editorial Headline */}
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-[#C5A059]">
            {slide.subtitle}
          </p>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            {slide.title}
          </h1>

          <p className="text-base sm:text-lg text-[#D8CEBE] font-normal leading-relaxed max-w-xl">
            {slide.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
            <button
              onClick={() => handleShopClick(slide.categoryTarget)}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#C5A059] text-[#141414] font-semibold text-sm tracking-wide hover:bg-[#E6C887] transition-all transform hover:-translate-y-0.5 shadow-lg shadow-black/30 cursor-pointer"
              id="hero-shop-cta-btn"
            >
              <span>Shop {slide.categoryTarget} Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollToSection('store-location')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 text-sm font-medium tracking-wide backdrop-blur-md transition-all cursor-pointer"
              id="hero-visit-store-btn"
            >
              <MapPin className="w-4 h-4 text-[#C5A059]" />
              <span>Visit Nagaon Store</span>
            </button>

            <a
              href="tel:09395503674"
              className="inline-flex sm:hidden items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#242220] text-white border border-[#3E3933] text-sm font-medium"
              id="hero-mobile-call-btn"
            >
              <Phone className="w-4 h-4 text-[#C5A059]" />
              <span>Call 093955 03674</span>
            </a>
          </div>
        </div>

        {/* Bottom Feature Micro-Cards */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A059]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Curated Fabrics</p>
              <p className="text-[11px] text-[#A39B8E]">Silks, Linen & Cotton</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A059]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">971+ Trust Reviews</p>
              <p className="text-[11px] text-[#A39B8E]">3.8★ Google Verified</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A059]">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Haibargaon Store</p>
              <p className="text-[11px] text-[#A39B8E]">Daccapatty, Nagaon</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#C5A059]">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Personal Support</p>
              <p className="text-[11px] text-[#A39B8E]">093955 03674</p>
            </div>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 flex items-center gap-2 z-20">
          <button
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))}
            className="p-2 rounded-full bg-black/40 text-white/80 hover:text-white hover:bg-black/70 border border-white/10 transition-colors"
            aria-label="Previous slide"
            id="hero-prev-slide-btn"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-1.5 px-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentSlide ? 'w-6 bg-[#C5A059]' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${i + 1}`}
                id={`hero-indicator-${i}`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="p-2 rounded-full bg-black/40 text-white/80 hover:text-white hover:bg-black/70 border border-white/10 transition-colors"
            aria-label="Next slide"
            id="hero-next-slide-btn"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
