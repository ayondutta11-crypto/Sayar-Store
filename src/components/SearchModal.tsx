import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const SearchModal: React.FC = () => {
  const {
    products,
    searchModalOpen,
    setSearchModalOpen,
    setQuickViewProduct,
    setFilters,
    scrollToSection,
  } = useShop();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [searchModalOpen]);

  // Handle ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchModalOpen) {
        setSearchModalOpen(false);
      }
      // Command/Ctrl + K shortcut to open search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchModalOpen, setSearchModalOpen]);

  if (!searchModalOpen) return null;

  const popularTags = [
    'Silk Saree',
    'Linen Kurta',
    'Chanderi Suit',
    'Bandhgala',
    'Kids Lehenga',
    'Cotton Chinos',
    'Eri Silk',
    'Bihu Festive',
  ];

  const searchResults = query.trim()
    ? products.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
    : [];

  const handleProductSelect = (product: any) => {
    setSearchModalOpen(false);
    setQuickViewProduct(product);
  };

  const handleTagClick = (tag: string) => {
    setQuery(tag);
  };

  const handleViewAllInShop = () => {
    setFilters((prev) => ({ ...prev, searchQuery: query, category: 'All' }));
    setSearchModalOpen(false);
    scrollToSection('shop');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 flex justify-center items-start">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={() => setSearchModalOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E8E2D9] overflow-hidden z-10 animate-fadeIn">
        
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-[#E8E2D9] bg-white flex items-center gap-3">
          <Search className="w-5 h-5 text-[#C5A059] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Silk Sarees, Kurtas, Linens, Bandhgalas..."
            className="w-full text-sm sm:text-base bg-transparent border-none focus:outline-none text-[#141414] placeholder:text-[#9B948A]"
            id="search-modal-input"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-[#7A7368] hover:text-[#141414]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setSearchModalOpen(false)}
            className="p-2 rounded-full hover:bg-[#F2ECE4] text-[#141414] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Popular Tags */}
        <div className="px-5 py-3.5 bg-[#FAF4EB] border-b border-[#E8E2D9] flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D2B] flex items-center gap-1 shrink-0">
            <Tag className="w-3 h-3" />
            <span>Popular:</span>
          </span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className="px-2.5 py-1 rounded-full text-xs font-medium bg-white text-[#554F46] hover:bg-[#141414] hover:text-white border border-[#E0D8CB] transition-colors whitespace-nowrap cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Search Results / Default State */}
        <div className="max-h-[60vh] overflow-y-auto p-5">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-xs text-[#7A7368] space-y-2">
              <p>Type keywords or select a popular tag above to find specific clothing items.</p>
              <p className="text-[11px] text-[#9B948A]">
                Sayar Store • Haibargaon, Daccapatty, Nagaon, Assam
              </p>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-editorial text-lg font-bold text-[#141414]">
                No styles found for "{query}"
              </p>
              <p className="text-xs text-[#6B655D]">
                Try broader keywords like "silk", "men", "kurta", or "festive".
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#7A7368] pb-1">
                <span>{searchResults.length} matching styles found</span>
                <button
                  onClick={handleViewAllInShop}
                  className="text-[#8C6D2B] font-semibold hover:underline flex items-center gap-1"
                >
                  <span>Filter in Shop View</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {searchResults.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductSelect(product)}
                  className="p-3 rounded-2xl bg-white border border-[#E8E2D9] hover:border-[#C5A059] hover:shadow-md transition-all flex items-center justify-between gap-3 cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-16 object-cover rounded-xl border border-[#E8E2D9] shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C6D2B] font-semibold">
                        {product.category} • {product.collection}
                      </span>
                      <h4 className="font-editorial text-sm font-bold text-[#141414] truncate group-hover:text-[#8C6D2B] transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#6B655D] truncate">{product.fabric}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-[#141414]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                    <span className="text-[10px] text-[#2E7D32] font-semibold">In Stock</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
