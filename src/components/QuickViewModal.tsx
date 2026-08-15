import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Star, Check, Phone, ShieldCheck, MapPin, Sparkles, RefreshCw } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const inWishlist = isInWishlist(product.id);

  const images = [product.image, product.secondaryImage].filter(Boolean) as string[];
  const currentSize = selectedSize || product.sizes[0] || 'Standard';
  const currentColor = selectedColor || (product.colors[0] ? product.colors[0].name : 'Default');

  const handleAddToCart = () => {
    addToCart(product, currentSize, currentColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex justify-center items-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative w-full max-w-4xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E8E2D9] overflow-hidden z-10 max-h-[92vh] flex flex-col md:flex-row animate-fadeIn">
        
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-[#141414] shadow-md transition-colors"
          id="quickview-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Gallery */}
        <div className="md:w-1/2 bg-[#F3ECE1] p-6 flex flex-col justify-between relative">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white shadow-sm relative">
            <img
              src={images[activeImageIdx] || product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.discountPercent && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold bg-[#8B1E2B] text-white shadow-md">
                {product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 mt-3 justify-center">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-14 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImageIdx === idx
                      ? 'border-[#C5A059] shadow-md scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Info & Actions */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto max-h-[70vh] md:max-h-[85vh] space-y-5 bg-white">
          
          {/* Header */}
          <div>
            <div className="flex items-center justify-between text-xs text-[#7A7368] mb-1">
              <span className="font-mono uppercase tracking-wider text-[#8C6D2B] font-bold">
                {product.category} • {product.collection}
              </span>
              <div className="flex items-center gap-1 text-[#F5B83D]">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-bold text-[#141414] text-xs">{product.rating}</span>
                <span className="text-[#9B948A]">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#141414] leading-tight">
              {product.name}
            </h2>
            <p className="text-xs text-[#6B655D] mt-1">{product.subtitle}</p>

            {/* Price */}
            <div className="flex items-baseline gap-2.5 mt-3 pt-3 border-t border-[#F2ECE4]">
              <span className="text-2xl font-bold text-[#141414]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#9B948A] line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              <span className="text-xs text-[#2E7D32] font-semibold">
                (Inclusive of all taxes)
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1 text-xs text-[#554F46] leading-relaxed">
            <p>{product.description}</p>
            <div className="pt-2 grid grid-cols-2 gap-2 text-[11px] font-mono text-[#6B655D]">
              <p><strong>Fabric:</strong> {product.fabric}</p>
              <p><strong>Fit:</strong> {product.fit}</p>
              <p className="col-span-2"><strong>Care:</strong> {product.care}</p>
            </div>
          </div>

          {/* Color Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-2">
              Color: <span className="font-normal text-[#6B655D]">{currentColor}</span>
            </label>
            <div className="flex items-center gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                    currentColor === c.name
                      ? 'border-[#141414] ring-2 ring-[#C5A059] ring-offset-2 scale-110'
                      : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                >
                  {currentColor === c.name && (
                    <Check className="w-3.5 h-3.5 text-white mix-blend-difference" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#141414]">
                Size: <span className="font-normal text-[#6B655D]">{currentSize}</span>
              </label>
              <span className="text-[11px] text-[#8C6D2B] font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>Standard Fit</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${
                    currentSize === sz
                      ? 'bg-[#141414] text-white shadow-sm font-bold'
                      : 'bg-[#FAF4EB] text-[#554F46] hover:bg-[#EAE2D8]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Action Buttons */}
          <div className="pt-3 border-t border-[#F2ECE4] space-y-3">
            <div className="flex items-center gap-3">
              {/* Stepper */}
              <div className="flex items-center border border-[#DDD4C5] rounded-xl bg-[#FAF7F2] p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-2.5 py-1 text-sm font-bold text-[#554F46] hover:bg-[#EAE2D8] rounded"
                >
                  -
                </button>
                <span className="px-3 text-xs font-mono font-bold text-[#141414]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-2.5 py-1 text-sm font-bold text-[#554F46] hover:bg-[#EAE2D8] rounded"
                >
                  +
                </button>
              </div>

              {/* Add to Bag CTA */}
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                  added
                    ? 'bg-[#2E7D32] text-white'
                    : 'bg-[#141414] text-white hover:bg-[#C5A059] hover:text-[#141414]'
                }`}
                id="quickview-add-to-cart-btn"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#E6C887]" />
                    <span>Add to Shopping Bag</span>
                  </>
                )}
              </button>

              {/* Wishlist toggle */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 rounded-xl border transition-all ${
                  inWishlist
                    ? 'bg-[#8B1E2B] text-white border-[#8B1E2B]'
                    : 'bg-[#FAF4EB] text-[#141414] border-[#E8DFC8] hover:bg-[#EAE2D8]'
                }`}
                aria-label="Save to wishlist"
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* In-Store Availability & Direct Contact */}
            <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8E2D9] space-y-1.5 text-xs">
              <div className="flex items-center gap-1.5 text-[#2E7D32] font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>Available for trial at Sayar Store (Haibargaon, Nagaon)</span>
              </div>
              <p className="text-[11px] text-[#7A7368] flex items-center justify-between">
                <span>Want to reserve your size before visiting?</span>
                <a
                  href="tel:09395503674"
                  className="font-bold text-[#8C6D2B] hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  <span>Call 093955 03674</span>
                </a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
