import React from 'react';
import { MapPin, Phone, ArrowUp, Sparkles, Heart, ShieldCheck, Instagram, Facebook, Twitter, Youtube, FileText } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer: React.FC = () => {
  const { scrollToSection, setFilters, setReadmeModalOpen } = useShop();

  const handleCategoryClick = (cat: string) => {
    setFilters((prev) => ({ ...prev, category: cat }));
    scrollToSection('shop');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141414] text-[#E8DFD5] pt-16 pb-12 border-t border-[#292622]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Brand & Newsletter / Trust Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#292622]">
          
          {/* Brand Wordmark & Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-editorial text-3xl font-bold tracking-[0.18em] text-white uppercase">
                S A Y A R
              </span>
              <span className="font-editorial text-2xl font-light text-[#C5A059]">
                Store
              </span>
            </div>

            <p className="text-xs uppercase font-mono tracking-widest text-[#C5A059]">
              Fashion That Fits Your Story
            </p>

            <p className="text-xs sm:text-sm text-[#A39B8E] leading-relaxed max-w-md">
              A premier clothing and lifestyle destination in <strong>Haibargaon, Daccapatty, Nagaon, Assam</strong>. Celebrating handcrafted Assamese silks, royal festive ensembles, breathable linens, and modern everyday essentials for the entire family.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-[#A39B8E] font-medium">Follow us:</span>
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-[#141414] transition-colors flex items-center justify-center cursor-pointer text-[#E8DFD5]" title="Instagram (Official)">
                  <Instagram className="w-4 h-4" />
                </span>
                <span className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-[#141414] transition-colors flex items-center justify-center cursor-pointer text-[#E8DFD5]" title="Facebook (Official)">
                  <Facebook className="w-4 h-4" />
                </span>
                <span className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-[#141414] transition-colors flex items-center justify-center cursor-pointer text-[#E8DFD5]" title="YouTube (Official)">
                  <Youtube className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Quick Department Links */}
          <div className="lg:col-span-2 sm:col-span-4 space-y-3">
            <h4 className="font-editorial text-sm font-bold tracking-wider uppercase text-white">
              Departments
            </h4>
            <ul className="space-y-2 text-xs text-[#A39B8E]">
              {['Women', 'Men', 'Kids', 'Ethnic', 'Western', 'Festive'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleCategoryClick(cat)}
                    className="hover:text-[#C5A059] transition-colors cursor-pointer"
                  >
                    {cat}’s Collection
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 sm:col-span-4 space-y-3">
            <h4 className="font-editorial text-sm font-bold tracking-wider uppercase text-white">
              Explore Store
            </h4>
            <ul className="space-y-2 text-xs text-[#A39B8E]">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-[#C5A059] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('shop')} className="hover:text-[#C5A059] transition-colors">
                  Product Catalogue
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('collections')} className="hover:text-[#C5A059] transition-colors">
                  Curated Collections
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('new-arrivals')} className="hover:text-[#C5A059] transition-colors">
                  New Arrivals
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-[#C5A059] transition-colors">
                  Brand Story
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('reviews')} className="hover:text-[#C5A059] transition-colors">
                  Customer Reviews (3.8★)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setReadmeModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[#C5A059] hover:underline font-medium pt-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>README.md Docs</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Store Location & Contact */}
          <div className="lg:col-span-3 sm:col-span-4 space-y-3">
            <h4 className="font-editorial text-sm font-bold tracking-wider uppercase text-white">
              Store & Helpline
            </h4>
            
            <div className="space-y-2.5 text-xs text-[#A39B8E]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>
                  Haibargaon, Daccapatty<br />
                  Nagaon, Assam 782001
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a
                  href="tel:09395503674"
                  className="font-bold text-white hover:text-[#C5A059] transition-colors"
                >
                  093955 03674
                </a>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[11px] text-[#A39B8E] mt-3">
                <p className="font-bold text-white mb-0.5">Google Rating: 3.8 / 5</p>
                <p>Based on 971 authentic local customer reviews in Nagaon.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Customer Care / Policy Badges */}
        <div className="py-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-[#292622] text-xs text-[#A39B8E]">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
            <span>100% Quality Inspected</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span>Authentic Assamese & Indian Weaves</span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#C5A059]" />
            <span>Haibargaon In-Store Trial</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#C5A059]" />
            <span>Phone Support: 093955 03674</span>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7368]">
          <div className="flex flex-wrap items-center gap-3 text-center sm:text-left">
            <span>© 2026 Sayar Store. All rights reserved. Clothing store in Haibargaon, Nagaon, Assam 782001.</span>
            <span className="hidden md:inline text-[#4A453E]">•</span>
            <button
              onClick={() => setReadmeModalOpen(true)}
              className="text-[#C5A059] hover:underline flex items-center gap-1 cursor-pointer font-mono"
            >
              <FileText className="w-3 h-3" />
              <span>README.md</span>
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs text-[#A39B8E] hover:text-white transition-colors cursor-pointer shrink-0"
            id="footer-back-to-top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
