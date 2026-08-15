import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, Tag, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    couponCode,
    appliedDiscount,
    applyCoupon,
    removeCoupon,
    setCheckoutModalOpen,
    scrollToSection,
  } = useShop();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!cartDrawerOpen) return null;

  const freeDeliveryThreshold = 2499;
  const isFreeDelivery = cartSubtotal >= freeDeliveryThreshold;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const deliveryProgress = Math.min(100, Math.round((cartSubtotal / freeDeliveryThreshold) * 100));

  const shippingFee = cartSubtotal === 0 ? 0 : isFreeDelivery ? 0 : 99;
  const finalTotal = Math.max(0, cartSubtotal - appliedDiscount + shippingFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const res = applyCoupon(inputCoupon);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
      setInputCoupon('');
    }
  };

  const handleProceedCheckout = () => {
    setCartDrawerOpen(false);
    setCheckoutModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-[#FAF7F2] shadow-2xl flex flex-col justify-between z-10">
        
        {/* Header */}
        <div className="p-5 border-b border-[#E8E2D9] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#141414]" />
            <h3 className="font-editorial text-xl font-bold text-[#141414]">
              Shopping Bag
            </h3>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8]">
              {cart.reduce((t, i) => t + i.quantity, 0)} items
            </span>
          </div>

          <button
            onClick={() => setCartDrawerOpen(false)}
            className="p-2 rounded-full hover:bg-[#F2ECE4] text-[#141414] transition-colors"
            id="cart-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Meter */}
        <div className="p-4 bg-[#FAF4EB] border-b border-[#E8E2D9] text-xs">
          <div className="flex items-center justify-between font-semibold text-[#141414] mb-1.5">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              {isFreeDelivery
                ? 'Unlocked: FREE Home Delivery across Assam & India!'
                : `Add ₹${remainingForFree.toLocaleString('en-IN')} more for Free Delivery`}
            </span>
            <span className="font-mono text-[#8C6D2B]">{deliveryProgress}%</span>
          </div>
          <div className="h-1.5 w-full bg-[#E0D8CB] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C5A059] rounded-full transition-all duration-500"
              style={{ width: `${deliveryProgress}%` }}
            />
          </div>
        </div>

        {/* Body: Cart Items or Empty */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF4EB] text-[#8C6D2B] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-editorial text-2xl font-bold text-[#141414]">
                Your bag is empty
              </h4>
              <p className="text-xs text-[#6B655D] max-w-xs mx-auto">
                Explore our festive silks, breathable linens, and daily wear collections from Sayar Store.
              </p>
              <button
                onClick={() => {
                  setCartDrawerOpen(false);
                  scrollToSection('shop');
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#141414] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#141414] transition-all"
                id="cart-empty-shop-btn"
              >
                <span>Start Shopping</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white border border-[#E8E2D9] shadow-sm flex gap-3.5 items-center justify-between"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover rounded-xl border border-[#E8E2D9] shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="font-editorial text-sm font-bold text-[#141414] truncate">
                    {item.product.name}
                  </h4>
                  
                  <div className="flex items-center gap-2 text-xs text-[#7A7368] mt-1">
                    <span className="bg-[#FAF4EB] px-2 py-0.5 rounded font-mono text-[11px] text-[#8C6D2B]">
                      Size: {item.selectedSize}
                    </span>
                    <span className="text-[11px] truncate">
                      {item.selectedColor}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Stepper */}
                    <div className="flex items-center border border-[#DDD4C5] rounded-lg bg-[#FAF7F2]">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-[#554F46] hover:bg-[#EAE2D8] rounded-l"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold font-mono text-[#141414]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-[#554F46] hover:bg-[#EAE2D8] rounded-r"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Item Price */}
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#141414]">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-[#9B948A] hover:text-[#8B1E2B] transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer with Calculations */}
        {cart.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E8E2D9] space-y-4">
            
            {/* Promo Code Form */}
            {couponCode ? (
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs">
                <div className="flex items-center gap-2 text-[#2E7D32] font-semibold">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Promo <strong>{couponCode}</strong> applied (-₹{appliedDiscount})</span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs text-red-600 hover:underline font-semibold"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    placeholder="Promo code (e.g. SAYAR10)"
                    className="flex-1 px-3 py-2 rounded-xl text-xs bg-[#FAF7F2] border border-[#E8E2D9] uppercase font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-[#C5A059]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#141414] text-white text-xs font-semibold hover:bg-[#C5A059] hover:text-[#141414] transition-all"
                  >
                    Apply
                  </button>
                </form>
                {couponError && (
                  <p className="text-[11px] text-red-600 mt-1">{couponError}</p>
                )}
              </div>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-[#554F46] pt-2 border-t border-[#F2ECE4]">
              <div className="flex justify-between">
                <span>Bag Subtotal</span>
                <span className="font-mono text-[#141414] font-semibold">
                  ₹{cartSubtotal.toLocaleString('en-IN')}
                </span>
              </div>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-[#2E7D32] font-semibold">
                  <span>Festive Discount</span>
                  <span>-₹{appliedDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="font-mono">
                  {shippingFee === 0 ? (
                    <strong className="text-[#2E7D32]">FREE</strong>
                  ) : (
                    `₹${shippingFee}`
                  )}
                </span>
              </div>

              <div className="flex justify-between text-base font-bold text-[#141414] pt-2 border-t border-[#E8E2D9]">
                <span>Grand Total</span>
                <span>₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={handleProceedCheckout}
              className="w-full py-3.5 px-6 rounded-xl bg-[#141414] text-white hover:bg-[#C5A059] hover:text-[#141414] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              id="cart-checkout-btn"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#7A7368]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span>In-Store Pickup & Cash on Delivery Available</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
