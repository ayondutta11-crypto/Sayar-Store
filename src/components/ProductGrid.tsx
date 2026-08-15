import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Search, RotateCcw, LayoutGrid, Grid3X3, Grid2X2, Sparkles, X, ChevronDown, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { SortOption } from '../types';

export const ProductGrid: React.FC = () => {
  const { products, filters, setFilters, resetFilters } = useShop();
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [gridCols, setGridCols] = useState<2 | 3 | 4>(3);

  const categories = ['All', 'Women', 'Men', 'Kids', 'Ethnic', 'Western', 'Festive'];
  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44', 'Free Size'];

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category match
      if (filters.category !== 'All') {
        if (filters.category === 'Ethnic') {
          if (p.category !== 'Ethnic' && !p.tags.includes('Ethnic') && !p.tags.includes('Silk') && !p.tags.includes('Traditional')) {
            return false;
          }
        } else if (p.category !== filters.category) {
          return false;
        }
      }

      // Search Query
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q));
        if (!match) return false;
      }

      // Price filter
      if (p.price < filters.minPrice || p.price > filters.maxPrice) {
        return false;
      }

      // Sizes filter
      if (filters.sizes.length > 0) {
        const hasSize = p.sizes.some((sz) => filters.sizes.includes(sz));
        if (!hasSize) return false;
      }

      // Stock
      if (filters.inStockOnly && !p.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      // default 'featured'
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
    });
  }, [products, filters]);

  const toggleSize = (sz: string) => {
    setFilters((prev) => {
      const exists = prev.sizes.includes(sz);
      return {
        ...prev,
        sizes: exists ? prev.sizes.filter((s) => s !== sz) : [...prev.sizes, sz],
      };
    });
  };

  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.searchQuery !== '' ||
    filters.minPrice > 0 ||
    filters.maxPrice < 10000 ||
    filters.sizes.length > 0 ||
    filters.inStockOnly;

  return (
    <section id="shop" className="py-20 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#EFE8DE] text-[#8C6D2B] border border-[#DDD4C5] mb-3">
            <Sparkles className="w-3 h-3 text-[#A47E38]" />
            <span>Complete Catalogue</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141414]">
            Shop Our Collections
          </h2>
          <p className="text-sm sm:text-base text-[#6B655D] mt-2">
            Handpicked fashion apparel tailored for weddings, festive galas, office wear, and elevated everyday life.
          </p>
        </div>

        {/* Category Tabs & Quick Controls */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-6 border-b border-[#E8E2D9]">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-2 lg:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilters((prev) => ({ ...prev, category: cat }))}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                  filters.category === cat
                    ? 'bg-[#141414] text-white shadow-md'
                    : 'bg-white text-[#554F46] hover:bg-[#EFE9E1] border border-[#E8E2D9]'
                }`}
                id={`shop-category-tab-${cat}`}
              >
                {cat === 'All' ? 'All Styles' : cat}
              </button>
            ))}
          </div>

          {/* Search bar inside catalogue */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#8C8377] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.searchQuery}
                onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
                placeholder="Search fabric, kurta, silk..."
                className="w-full pl-9 pr-8 py-2 rounded-full text-xs sm:text-sm bg-white border border-[#E8E2D9] focus:outline-none focus:ring-2 focus:ring-[#C5A059] text-[#141414]"
                id="shop-search-input"
              />
              {filters.searchQuery && (
                <button
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8377] hover:text-[#141414]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Filter Toggle Button (Mobile & Tablet) */}
            <button
              onClick={() => setFilterDrawerOpen(!filterDrawerOpen)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                hasActiveFilters
                  ? 'bg-[#8C6D2B] text-white border-[#8C6D2B]'
                  : 'bg-white text-[#141414] border-[#E8E2D9] hover:bg-[#EFE9E1]'
              }`}
              id="shop-filter-toggle-btn"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as SortOption }))}
                className="appearance-none bg-white border border-[#E8E2D9] text-[#141414] text-xs sm:text-sm font-medium py-2 pl-3.5 pr-8 rounded-full focus:outline-none focus:ring-2 focus:ring-[#C5A059] cursor-pointer"
                id="shop-sort-select"
              >
                <option value="featured">Featured / Bestsellers</option>
                <option value="newest">New Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated (★)</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#7A7368] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Desktop Grid Layout Toggles */}
            <div className="hidden xl:flex items-center gap-1 bg-white border border-[#E8E2D9] p-1 rounded-full">
              <button
                onClick={() => setGridCols(2)}
                className={`p-1.5 rounded-full transition-colors ${
                  gridCols === 2 ? 'bg-[#141414] text-white' : 'text-[#7A7368] hover:text-[#141414]'
                }`}
                aria-label="2 columns grid"
              >
                <Grid2X2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded-full transition-colors ${
                  gridCols === 3 ? 'bg-[#141414] text-white' : 'text-[#7A7368] hover:text-[#141414]'
                }`}
                aria-label="3 columns grid"
              >
                <Grid3X3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-1.5 rounded-full transition-colors ${
                  gridCols === 4 ? 'bg-[#141414] text-white' : 'text-[#7A7368] hover:text-[#141414]'
                }`}
                aria-label="4 columns grid"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 flex-wrap pt-4">
            <span className="text-xs font-semibold text-[#7A7368]">Active:</span>
            {filters.category !== 'All' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-white border border-[#DDD5C8] text-[#141414]">
                Category: {filters.category}
                <button
                  onClick={() => setFilters((p) => ({ ...p, category: 'All' }))}
                  className="hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.searchQuery && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-white border border-[#DDD5C8] text-[#141414]">
                "{filters.searchQuery}"
                <button
                  onClick={() => setFilters((p) => ({ ...p, searchQuery: '' }))}
                  className="hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.sizes.map((sz) => (
              <span
                key={sz}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-white border border-[#DDD5C8] text-[#141414]"
              >
                Size: {sz}
                <button onClick={() => toggleSize(sz)} className="hover:text-red-600">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            {filters.maxPrice < 10000 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-white border border-[#DDD5C8] text-[#141414]">
                Under ₹{filters.maxPrice.toLocaleString('en-IN')}
                <button
                  onClick={() => setFilters((p) => ({ ...p, maxPrice: 10000 }))}
                  className="hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B1E2B] hover:underline cursor-pointer ml-2"
              id="shop-reset-filters-btn"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All</span>
            </button>
          </div>
        )}

        {/* Collapsible Filter Panel */}
        {filterDrawerOpen && (
          <div className="mt-4 p-6 rounded-2xl bg-white border border-[#E8E2D9] shadow-md grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {/* Price Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-2">
                Max Price: ₹{filters.maxPrice.toLocaleString('en-IN')}
              </label>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={filters.maxPrice}
                onChange={(e) => setFilters((p) => ({ ...p, maxPrice: Number(e.target.value) }))}
                className="w-full accent-[#C5A059] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-[#7A7368] mt-1">
                <span>₹1,000</span>
                <span>₹5,000</span>
                <span>₹10,000</span>
              </div>
            </div>

            {/* Sizes Filter */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-2">
                Sizes
              </label>
              <div className="flex flex-wrap gap-1.5">
                {allSizes.map((sz) => {
                  const active = filters.sizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      onClick={() => toggleSize(sz)}
                      className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-colors ${
                        active
                          ? 'bg-[#141414] text-white font-bold'
                          : 'bg-[#F4EFEB] text-[#554F46] hover:bg-[#EAE2D8]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick stock and action */}
            <div className="flex flex-col justify-between">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-2">
                  Availability
                </label>
                <label className="flex items-center gap-2 text-xs text-[#554F46] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={(e) => setFilters((p) => ({ ...p, inStockOnly: e.target.checked }))}
                    className="rounded accent-[#C5A059]"
                  />
                  <span>Show in-stock items only</span>
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  onClick={resetFilters}
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold text-[#7A7368] hover:bg-[#F4EFEB]"
                >
                  Clear Filters
                </button>
                <button
                  onClick={() => setFilterDrawerOpen(false)}
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#141414] text-white"
                >
                  Apply & Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Results Counter */}
        <div className="py-4 flex items-center justify-between text-xs text-[#7A7368]">
          <p>
            Showing <strong className="text-[#141414]">{filteredProducts.length}</strong> styles in Sayar Store catalogue
          </p>
          <span className="hidden sm:inline">Store Pickup Available in Haibargaon, Nagaon</span>
        </div>

        {/* Products Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div
            className={`grid gap-6 ${
              gridCols === 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : gridCols === 4
                ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#E8E2D9] p-12 text-center max-w-lg mx-auto my-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#FAF4EB] text-[#8C6D2B] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-[#141414]">
              No apparel matched your filters
            </h3>
            <p className="text-sm text-[#6B655D]">
              Try clearing specific size or price limits, or browse all categories to explore our full inventory.
            </p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141414] text-white text-xs font-semibold hover:bg-[#2C2925] transition-all cursor-pointer"
              id="empty-state-reset-btn"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
