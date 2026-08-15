import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    products,
    wishlistDrawerOpen,
    setWishlistDrawerOpen,
    toggleWishlist,
    addToCart,
    scrollToSection,
  } = useShop();

  if (!wishlistDrawerOpen) return null;

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const handleMoveToBag = (product: any) => {
    addToCart(product);
    toggleWishlist(product.id);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setWishlistDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-[#FAF7F2] shadow-2xl flex flex-col justify-between z-10">
        
        {/* Header */}
        <div className="p-5 border-b border-[#E8E2D9] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 fill-[#8B1E2B] text-[#8B1E2B]" />
            <h3 className="font-editorial text-xl font-bold text-[#141414]">
              Saved Wishlist
            </h3>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8]">
              {wishlistProducts.length} items
            </span>
          </div>

          <button
            onClick={() => setWishlistDrawerOpen(false)}
            className="p-2 rounded-full hover:bg-[#F2ECE4] text-[#141414] transition-colors"
            id="wishlist-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {wishlistProducts.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF4EB] text-[#8B1E2B] flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <h4 className="font-editorial text-2xl font-bold text-[#141414]">
                Your wishlist is empty
              </h4>
              <p className="text-xs text-[#6B655D] max-w-xs mx-auto">
                Save your favorite silk sarees, linen shirts, and festive outfits to review anytime.
              </p>
              <button
                onClick={() => {
                  setWishlistDrawerOpen(false);
                  scrollToSection('shop');
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#141414] transition-all"
                id="wishlist-empty-browse-btn"
              >
                <span>Browse Collections</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="p-4 rounded-2xl bg-white border border-[#E8E2D9] shadow-sm flex gap-3.5 items-center justify-between"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-24 object-cover rounded-xl border border-[#E8E2D9] shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-[#8C6D2B]">
                    {product.category}
                  </span>
                  <h4 className="font-editorial text-sm font-bold text-[#141414] truncate">
                    {product.name}
                  </h4>
                  <p className="text-xs font-bold text-[#141414] mt-1">
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => handleMoveToBag(product)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] text-white text-xs font-semibold hover:bg-[#C5A059] hover:text-[#141414] transition-all"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Move to Bag</span>
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="p-1.5 rounded-lg text-[#9B948A] hover:text-[#8B1E2B] hover:bg-[#FAF4EB] transition-colors"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlistProducts.length > 0 && (
          <div className="p-4 bg-white border-t border-[#E8E2D9] text-center">
            <button
              onClick={() => {
                setWishlistDrawerOpen(false);
                scrollToSection('shop');
              }}
              className="text-xs text-[#8C6D2B] font-semibold hover:underline"
            >
              Continue exploring Sayar Store styles
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
