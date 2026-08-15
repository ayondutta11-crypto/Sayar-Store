import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, Phone, ArrowRight, MapPin, Sparkles, FileText } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    cartSubtotal,
    wishlist,
    setCartDrawerOpen,
    setWishlistDrawerOpen,
    setSearchModalOpen,
    setReadmeModalOpen,
    scrollToSection,
    activeSection,
    setFilters
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'collections', label: 'Collections' },
    { id: 'new-arrivals', label: 'New Arrivals' },
    { id: 'about', label: 'Our Story' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'store-location', label: 'Store & Contact' },
  ];

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  const handleCategoryNav = (cat: string) => {
    setFilters((prev) => ({ ...prev, category: cat }));
    scrollToSection('shop');
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-30 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm border-b border-[#E8E2D9] py-3.5'
            : 'bg-[#FAF7F2] border-b border-[#ECE5DC] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-lg text-[#1C1A17] hover:bg-[#EFE9E1] transition-colors"
              aria-label="Open navigation menu"
              id="navbar-mobile-menu-btn"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              onClick={() => setSearchModalOpen(true)}
              className="p-2 rounded-lg text-[#1C1A17] hover:bg-[#EFE9E1] transition-colors sm:hidden"
              aria-label="Search clothing"
              id="navbar-mobile-search-btn"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Brand Logo / Wordmark */}
          <div className="flex items-center">
            <button
              onClick={() => scrollToSection('home')}
              className="text-left group cursor-pointer"
              id="navbar-logo-btn"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-editorial text-2xl sm:text-3xl font-bold tracking-[0.18em] text-[#141414] group-hover:text-[#A47E38] transition-colors uppercase">
                  S A Y A R
                </span>
                <span className="font-editorial text-xl sm:text-2xl font-light text-[#A47E38]">
                  Store
                </span>
              </div>
              <p className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#7A7368] -mt-1 hidden sm:block">
                Haibargaon • Nagaon, Assam
              </p>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-medium tracking-wide transition-colors relative py-1 cursor-pointer ${
                  activeSection === link.id
                    ? 'text-[#141414] font-semibold'
                    : 'text-[#5C554B] hover:text-[#141414]'
                }`}
                id={`navbar-link-${link.id}`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A059] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchModalOpen(true)}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs text-[#5C554B] bg-[#EFE8DE] hover:bg-[#E5DCD0] hover:text-[#141414] transition-all cursor-pointer"
              id="navbar-search-btn"
            >
              <Search className="w-3.5 h-3.5 text-[#7A7368]" />
              <span className="hidden md:inline">Search apparel...</span>
              <kbd className="hidden md:inline text-[9px] bg-white/80 px-1.5 py-0.5 rounded text-[#7A7368] border border-[#DDD5C8]">⌘K</kbd>
            </button>

            {/* Direct Call Quick Action */}
            <a
              href="tel:09395503674"
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#141414] border border-[#D5CBC0] hover:border-[#C5A059] hover:bg-[#F3ECE1] transition-all"
              id="navbar-call-btn"
              title="Call Sayar Store"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>093955 03674</span>
            </a>

            {/* In-App README / Docs Modal Trigger */}
            <button
              onClick={() => setReadmeModalOpen(true)}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-[#5C554B] hover:text-[#141414] hover:bg-[#EFE8DE] transition-colors cursor-pointer border border-transparent hover:border-[#D5CBC0]"
              id="navbar-readme-btn"
              title="View Project README.md"
            >
              <FileText className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>README.md</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setWishlistDrawerOpen(true)}
              className="p-2 sm:p-2.5 rounded-full text-[#141414] hover:bg-[#EFE9E1] relative transition-colors cursor-pointer"
              aria-label={`Wishlist (${wishlist.length} items)`}
              id="navbar-wishlist-btn"
            >
              <Heart className="w-5 h-5 text-[#38332C]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-[#8B1E2B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={() => setCartDrawerOpen(true)}
              className="flex items-center gap-2 py-2 px-3 sm:px-3.5 rounded-full bg-[#141414] text-white hover:bg-[#2A2724] transition-all cursor-pointer shadow-sm hover:shadow"
              aria-label={`Shopping Bag (${cartCount} items, total ₹${cartSubtotal})`}
              id="navbar-cart-btn"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-[#E8DFD5]" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#C5A059] text-[#141414] text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-semibold hidden sm:inline text-[#FAF7F2]">
                {cartCount > 0 ? `₹${cartSubtotal.toLocaleString('en-IN')}` : 'Bag'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer Backdrop & Modal */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#FAF7F2] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-5 border-b border-[#E8E2D9]">
                <div>
                  <span className="font-editorial text-2xl font-bold tracking-wider text-[#141414] uppercase">
                    SAYAR STORE
                  </span>
                  <p className="text-[10px] uppercase font-mono tracking-widest text-[#7A7368]">
                    Nagaon, Assam
                  </p>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full text-[#141414] hover:bg-[#EFE9E1]"
                  aria-label="Close menu"
                  id="navbar-mobile-close-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category Quick Chips */}
              <div className="my-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#7A7368] mb-2.5">
                  Browse Department
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {['Women', 'Men', 'Kids', 'Ethnic', 'Western', 'Festive'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryNav(cat)}
                      className="px-3 py-2 text-xs font-medium text-left bg-white border border-[#E8E2D9] rounded-lg text-[#1C1A17] hover:border-[#C5A059] hover:bg-[#F6F0E7] transition-all flex items-center justify-between"
                      id={`mobile-cat-btn-${cat}`}
                    >
                      <span>{cat}</span>
                      <ArrowRight className="w-3 h-3 text-[#A47E38]" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Navigation Links */}
              <div className="space-y-1 py-3 border-t border-[#E8E2D9]">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium text-[#1C1A17] hover:bg-[#EFE9E1] transition-colors flex items-center justify-between"
                    id={`mobile-nav-${link.id}`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#8C8377]" />
                  </button>
                ))}
                
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setReadmeModalOpen(true);
                  }}
                  className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-[#8C6D2B] bg-[#FAF4EB] hover:bg-[#F3ECE1] transition-colors flex items-center justify-between mt-2 border border-[#E8DFC8]"
                  id="mobile-nav-readme"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#C5A059]" />
                    <span>View README.md</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#8C6D2B]" />
                </button>
              </div>
            </div>

            {/* Drawer Footer info */}
            <div className="pt-6 border-t border-[#E8E2D9] space-y-3">
              <a
                href="tel:09395503674"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141414] text-white text-xs font-semibold hover:bg-[#2A2724] transition-all"
                id="mobile-drawer-call-btn"
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Call Store (093955 03674)</span>
              </a>

              <div className="text-center">
                <p className="text-[11px] text-[#7A7368] flex items-center justify-center gap-1">
                  <MapPin className="w-3 h-3 text-[#C5A059]" />
                  <span>Haibargaon, Daccapatty, Nagaon, Assam</span>
                </p>
                <p className="text-[10px] text-[#9B948A] mt-1">
                  Google Rating: 3.8 ★ (971 reviews)
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
