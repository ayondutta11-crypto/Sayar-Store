import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Scissors } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const BrandStory: React.FC = () => {
  const { scrollToSection } = useShop();

  return (
    <section id="about" className="py-20 sm:py-24 bg-[#FAF7F2] border-b border-[#E8E2D9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Editorial Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image */}
              <div className="rounded-2xl overflow-hidden shadow-xl border border-[#E0D8CB] bg-white aspect-[4/5] relative">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80"
                  alt="Sayar Store Fashion Curation"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                
                {/* Floating badge inside image */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-white/40 shadow-lg text-[#1C1A17]">
                  <p className="font-editorial text-lg font-bold">Sayar Store • Haibargaon</p>
                  <p className="text-xs text-[#6B655D] mt-0.5">Daccapatty, Nagaon, Assam 782001</p>
                </div>
              </div>

              {/* Secondary Floating Accent Card */}
              <div className="hidden sm:block absolute -bottom-6 -right-6 w-48 rounded-xl bg-[#141414] text-white p-4 shadow-2xl border border-[#2D2A26]">
                <div className="flex items-center gap-1.5 text-[#C5A059] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-mono tracking-widest uppercase">Assam Heritage</span>
                </div>
                <p className="font-editorial text-sm font-semibold leading-snug">
                  Artisanal weaves & contemporary silhouettes.
                </p>
              </div>

              {/* Decorative subtle border box */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-[#C5A059]/40 rounded-2xl -z-10 hidden sm:block" />
            </div>
          </div>

          {/* Right Column: Editorial Text & Values */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#EFE8DE] text-[#8C6D2B] border border-[#DDD4C5]">
              <Sparkles className="w-3 h-3 text-[#A47E38]" />
              <span>Our Heritage & Vision</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141414] leading-[1.15]">
              Fashion that fits your story.
            </h2>

            <p className="text-base sm:text-lg text-[#554F46] leading-relaxed">
              Nestled in the vibrant heart of <strong>Haibargaon, Daccapatty in Nagaon, Assam</strong>, Sayar Store is a premier clothing destination founded on a simple philosophy: clothing should celebrate individuality, honour craftsmanship, and offer effortless everyday luxury.
            </p>

            <p className="text-sm sm:text-base text-[#6B655D] leading-relaxed">
              Whether you are preparing for a festive wedding, welcoming Rongali Bihu, dressing for modern workplace success, or curating everyday wardrobe essentials for your family, our collections are selected with an uncompromising eye for fabric comfort, durable stitching, and distinctive style.
            </p>

            {/* 3 Core Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#E8E2D9]">
                <div className="w-8 h-8 rounded-lg bg-[#FAF4EB] flex items-center justify-center text-[#A47E38] mb-2.5">
                  <Scissors className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-xs text-[#141414] uppercase tracking-wider">
                  Artisanal Cuts
                </h3>
                <p className="text-[12px] text-[#6B655D] mt-1 leading-snug">
                  From traditional silk drapes to modern tapered fits.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E8E2D9]">
                <div className="w-8 h-8 rounded-lg bg-[#FAF4EB] flex items-center justify-center text-[#A47E38] mb-2.5">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-xs text-[#141414] uppercase tracking-wider">
                  Trusted Local Care
                </h3>
                <p className="text-[12px] text-[#6B655D] mt-1 leading-snug">
                  Over 970+ Google customer reviews in Nagaon.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E8E2D9]">
                <div className="w-8 h-8 rounded-lg bg-[#FAF4EB] flex items-center justify-center text-[#A47E38] mb-2.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-xs text-[#141414] uppercase tracking-wider">
                  Honest Pricing
                </h3>
                <p className="text-[12px] text-[#6B655D] mt-1 leading-snug">
                  Premium fabrics accessible for all celebrations.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToSection('collections')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] text-white font-medium text-xs sm:text-sm tracking-wider uppercase hover:bg-[#2C2925] transition-all cursor-pointer shadow-sm"
                id="brand-story-collections-btn"
              >
                <span>Discover Our Collections</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              <button
                onClick={() => scrollToSection('store-location')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#141414] hover:text-[#A47E38] underline underline-offset-4 transition-colors cursor-pointer"
                id="brand-story-visit-btn"
              >
                <span>Visit Us in Haibargaon</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
