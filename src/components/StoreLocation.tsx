import React from 'react';
import { MapPin, Phone, Navigation, Clock, Car, Sparkles, Building2, ExternalLink } from 'lucide-react';

export const StoreLocation: React.FC = () => {
  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=Sayar+Store+Haibargaon+Daccapatty+Nagaon+Assam+782001';

  return (
    <section id="store-location" className="py-20 sm:py-24 bg-[#FAF7F2] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#EFE8DE] text-[#8C6D2B] border border-[#DDD4C5] mb-3">
            <Sparkles className="w-3 h-3 text-[#A47E38]" />
            <span>Store Visit & Experience</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141414]">
            Visit Us in Nagaon, Assam
          </h2>
          <p className="text-sm sm:text-base text-[#6B655D] mt-2">
            Experience our fabrics in person, try on handpicked festive outfits, and enjoy warm, personalized styling assistance.
          </p>
        </div>

        {/* 2-Column Store Info and Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Official Store Info Box */}
          <div className="lg:col-span-5 bg-[#141414] text-[#FAF7F2] rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-xl border border-[#2D2A26]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#C5A059]/20 text-[#E6C887] border border-[#C5A059]/30 mb-6">
                <Building2 className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Flagship Destination</span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-2">
                Sayar Store
              </h3>
              <p className="text-xs text-[#A39B8E] uppercase tracking-widest font-mono mb-6">
                Clothing & Fashion Store
              </p>

              {/* Address Card */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A39B8E] uppercase font-mono tracking-wider">Address</p>
                    <p className="text-sm sm:text-base font-medium text-[#FAF7F2] leading-relaxed mt-0.5">
                      Haibargaon, Daccapatty<br />
                      Nagaon, Assam 782001<br />
                      India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5 pt-3 border-t border-white/10">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A39B8E] uppercase font-mono tracking-wider">Direct Phone</p>
                    <a
                      href="tel:09395503674"
                      className="text-lg font-bold text-[#E6C887] hover:text-white transition-colors block mt-0.5"
                    >
                      093955 03674
                    </a>
                  </div>
                </div>

                {/* Reviews Summary */}
                <div className="flex items-start gap-3.5 pt-3 border-t border-white/10">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#C5A059] shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A39B8E] uppercase font-mono tracking-wider">Google Reputation</p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      3.8 ★ / 5.0 <span className="text-[#A39B8E] font-normal">(971 verified reviews)</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#C5A059] text-[#141414] font-semibold text-xs uppercase tracking-wider hover:bg-[#E6C887] transition-all shadow-md"
                id="location-get-directions-btn"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href="tel:09395503674"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 font-medium text-xs uppercase tracking-wider transition-all"
                id="location-call-store-btn"
              >
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <span>Call Store</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Map & Visit Amenities */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            
            {/* Map Frame / Visual Embed Representation */}
            <div className="relative rounded-3xl overflow-hidden bg-white border border-[#E8E2D9] shadow-sm flex-1 min-h-[300px] flex flex-col">
              
              {/* Top Banner on Map */}
              <div className="p-4 bg-[#FAF7F2] border-b border-[#E8E2D9] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
                  <span className="text-xs font-bold text-[#141414]">Live Location: Haibargaon, Nagaon</span>
                </div>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#8C6D2B] font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Map Illustration & Interactive Visual Frame */}
              <div className="relative flex-1 bg-[#ECE5DA] overflow-hidden flex items-center justify-center min-h-[260px]">
                {/* Stylized Map Grid / Background representation */}
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage: `radial-gradient(#C5A059 1px, transparent 1px), radial-gradient(#141414 1px, #ECE5DA 1px)`,
                    backgroundSize: '24px 24px',
                    backgroundPosition: '0 0, 12px 12px',
                  }}
                />

                {/* Road lines simulation */}
                <div className="absolute top-1/2 left-0 right-0 h-4 bg-white/70 transform -rotate-6 shadow-inner" />
                <div className="absolute top-0 bottom-0 left-1/3 w-4 bg-white/70 transform rotate-12 shadow-inner" />
                <div className="absolute top-10 right-10 bottom-10 left-1/2 border-2 border-dashed border-[#A47E38]/40 rounded-full pointer-events-none" />

                {/* Central Pin Card */}
                <div className="relative z-10 p-5 rounded-2xl bg-white/95 backdrop-blur-md shadow-2xl border border-[#E0D8CB] text-center max-w-xs animate-bounce-subtle">
                  <div className="w-10 h-10 rounded-full bg-[#141414] text-[#C5A059] flex items-center justify-center mx-auto mb-2 shadow-md">
                    <MapPin className="w-5 h-5 fill-current" />
                  </div>
                  <h4 className="font-editorial text-lg font-bold text-[#141414]">Sayar Store</h4>
                  <p className="text-xs text-[#6B655D] mt-0.5">Haibargaon, Daccapatty</p>
                  <p className="text-[11px] font-mono text-[#8C6D2B] font-semibold mt-1">Nagaon, Assam 782001</p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#141414] text-white text-[11px] font-semibold hover:bg-[#C5A059] hover:text-[#141414] transition-all"
                  >
                    <span>Start Navigation</span>
                    <Navigation className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Visit Perks Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9] flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FAF4EB] text-[#8C6D2B] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#141414] uppercase tracking-wider">Visiting Hours</h4>
                  <p className="text-xs text-[#6B655D] mt-0.5 leading-snug">
                    Open throughout the week for your convenience. Please call ahead during festive seasons.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9] flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FAF4EB] text-[#8C6D2B] flex items-center justify-center shrink-0 mt-0.5">
                  <Car className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#141414] uppercase tracking-wider">Location & Parking</h4>
                  <p className="text-xs text-[#6B655D] mt-0.5 leading-snug">
                    Conveniently positioned on Daccapatty Main Road in Haibargaon with convenient two-wheeler parking.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
