import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Star, Check } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, featured = false }) => {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
  } = useShop();

  const [isHovered, setIsHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Standard');
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0] ? product.colors[0].name : 'Default'
  );
  const [addedAnim, setAddedAnim] = useState(false);

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedSize, selectedColor, 1);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1500);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div
      className={`group relative bg-white rounded-2xl border border-[#EBE4DA] overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-[#D5C6B0] flex flex-col justify-between ${
        featured ? 'ring-1 ring-[#C5A059]/40' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={`product-card-${product.id}`}
    >
      {/* Top Image Container */}
      <div className="relative aspect-[3/4] bg-[#F5EFE8] overflow-hidden cursor-pointer">
        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
          onClick={() => setQuickViewProduct(product)}
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestseller && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#141414] text-[#E6C887] shadow-sm">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#C5A059] text-[#141414] shadow-sm">
              New Arrival
            </span>
          )}
          {product.discountPercent && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#8B1E2B] text-white shadow-sm">
              {product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 cursor-pointer ${
            inWishlist
              ? 'bg-[#8B1E2B] text-white shadow-md'
              : 'bg-white/80 text-[#2C2925] hover:bg-white hover:text-[#8B1E2B]'
          }`}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          id={`wishlist-toggle-${product.id}`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button Hover Overlay */}
        <div className="absolute inset-x-3 bottom-3 hidden sm:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            onClick={handleQuickView}
            className="flex-1 py-2 px-3 rounded-xl bg-white/95 backdrop-blur-md text-[#141414] hover:bg-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transition-all cursor-pointer border border-[#E0D8CB]"
            id={`quickview-btn-${product.id}`}
          >
            <Eye className="w-3.5 h-3.5 text-[#8C6D2B]" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-[#7A7368] mb-1.5">
            <span className="font-mono uppercase tracking-wider text-[11px] text-[#8C6D2B] font-semibold">
              {product.category} • {product.collection}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#F5B83D] text-[#F5B83D]" />
              <span className="font-bold text-[#141414] text-[11px]">{product.rating}</span>
              <span className="text-[10px] text-[#9B948A]">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => setQuickViewProduct(product)}
            className="font-editorial text-base sm:text-lg font-bold text-[#141414] line-clamp-1 hover:text-[#A47E38] transition-colors cursor-pointer"
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Subtitle / Fabric snippet */}
          <p className="text-xs text-[#6B655D] line-clamp-1 mt-0.5">
            {product.subtitle || product.fabric}
          </p>

          {/* Color & Size Swatches */}
          <div className="mt-3 flex items-center justify-between gap-2 pt-2 border-t border-[#F2ECE4]">
            {/* Colors */}
            <div className="flex items-center gap-1.5">
              {product.colors.slice(0, 3).map((col) => (
                <button
                  key={col.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(col.name);
                  }}
                  className={`w-4 h-4 rounded-full border transition-all ${
                    selectedColor === col.name
                      ? 'ring-2 ring-[#C5A059] ring-offset-1 scale-110'
                      : 'border-black/20 hover:scale-105'
                  }`}
                  style={{ backgroundColor: col.hex }}
                  title={col.name}
                  aria-label={col.name}
                />
              ))}
              {product.colors.length > 3 && (
                <span className="text-[10px] font-mono text-[#7A7368]">
                  +{product.colors.length - 3}
                </span>
              )}
            </div>

            {/* Sizes */}
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-0.5">
              {product.sizes.slice(0, 4).map((sz) => (
                <button
                  key={sz}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(sz);
                  }}
                  className={`px-1.5 py-0.5 text-[10px] font-mono rounded transition-colors ${
                    selectedSize === sz
                      ? 'bg-[#141414] text-white font-bold'
                      : 'bg-[#F2ECE4] text-[#554F46] hover:bg-[#E5DCD0]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing & Add to Bag */}
        <div className="pt-3 border-t border-[#F2ECE4] flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-bold text-[#141414]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#9B948A] line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <span className="text-[10px] text-[#7A7368]">Incl. of all taxes</span>
          </div>

          <button
            onClick={handleAddToCart}
            className={`py-2 px-3 sm:px-3.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
              addedAnim
                ? 'bg-[#2E7D32] text-white'
                : 'bg-[#141414] text-white hover:bg-[#C5A059] hover:text-[#141414]'
            }`}
            id={`add-to-cart-btn-${product.id}`}
            aria-label={`Add ${product.name} to bag`}
          >
            {addedAnim ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-[#E6C887]" />
                <span className="hidden sm:inline">Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
