import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, MapPin, Phone, Truck, CreditCard, Sparkles, Building2, Printer, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    appliedDiscount,
    couponCode,
    checkoutModalOpen,
    setCheckoutModalOpen,
    clearCart,
    showToast,
  } = useShop();

  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');

  // Form Fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Nagaon');
  const [state, setState] = useState('Assam');
  const [pincode, setPincode] = useState('782001');
  const [deliveryMethod, setDeliveryMethod] = useState<'home' | 'store_pickup'>('home');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'store_pay' | 'card'>('cod');

  const [completedOrder, setCompletedOrder] = useState<any>(null);

  if (!checkoutModalOpen) return null;

  const isFreeDelivery = cartSubtotal >= 2499 || deliveryMethod === 'store_pickup';
  const shippingFee = cartSubtotal === 0 ? 0 : isFreeDelivery ? 0 : 99;
  const finalTotal = Math.max(0, cartSubtotal - appliedDiscount + shippingFee);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || (deliveryMethod === 'home' && (!address.trim() || !pincode.trim()))) {
      showToast('Please complete required delivery details', 'error');
      return;
    }
    setStep('payment');
  };

  const handlePlaceOrder = () => {
    const orderId = `SAYAR-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderData = {
      orderId,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customer: { name, phone, email, address, city, state, pincode },
      items: [...cart],
      deliveryMethod,
      paymentMethod,
      subtotal: cartSubtotal,
      discount: appliedDiscount,
      shippingFee,
      total: finalTotal,
      couponCode,
    };

    setCompletedOrder(orderData);
    setStep('success');
    clearCart();
    showToast('Order confirmed successfully!', 'success');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex justify-center items-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => {
          if (step !== 'success') setCheckoutModalOpen(false);
        }}
      />

      <div className="relative w-full max-w-2xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E8E2D9] overflow-hidden z-10 max-h-[92vh] flex flex-col animate-fadeIn">
        
        {/* Header */}
        <div className="p-5 border-b border-[#E8E2D9] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
            <div>
              <h3 className="font-editorial text-xl font-bold text-[#141414]">
                {step === 'success' ? 'Order Confirmation' : 'Secure Checkout'}
              </h3>
              <p className="text-[11px] font-mono text-[#7A7368]">
                Sayar Store • Haibargaon, Nagaon, Assam
              </p>
            </div>
          </div>

          <button
            onClick={() => setCheckoutModalOpen(false)}
            className="p-2 rounded-full hover:bg-[#F2ECE4] text-[#141414] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {step !== 'success' && (
          <div className="bg-[#FAF4EB] px-6 py-2.5 border-b border-[#E8E2D9] flex items-center justify-between text-xs font-semibold">
            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                step === 'details' ? 'bg-[#141414] text-white' : 'bg-[#2E7D32] text-white'
              }`}>
                1
              </span>
              <span className={step === 'details' ? 'text-[#141414]' : 'text-[#2E7D32]'}>
                Address & Delivery
              </span>
            </div>

            <div className="h-0.5 w-12 bg-[#DDD4C5]" />

            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                step === 'payment' ? 'bg-[#141414] text-white' : 'bg-[#DDD4C5] text-[#7A7368]'
              }`}>
                2
              </span>
              <span className={step === 'payment' ? 'text-[#141414]' : 'text-[#7A7368]'}>
                Payment & Review
              </span>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* STEP 1: Details & Address */}
          {step === 'details' && (
            <form onSubmit={handleDetailsSubmit} className="space-y-4">
              
              {/* Delivery Choice Toggle */}
              <div className="p-1 rounded-2xl bg-[#EFE8DE] border border-[#DDD4C5] grid grid-cols-2 gap-1 mb-4">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('home')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    deliveryMethod === 'home'
                      ? 'bg-white text-[#141414] shadow-sm'
                      : 'text-[#6B655D] hover:text-[#141414]'
                  }`}
                >
                  <Truck className="w-4 h-4" />
                  <span>Home Delivery (Assam & India)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('store_pickup')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    deliveryMethod === 'store_pickup'
                      ? 'bg-white text-[#141414] shadow-sm'
                      : 'text-[#6B655D] hover:text-[#141414]'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>In-Store Pickup (Haibargaon)</span>
                </button>
              </div>

              {deliveryMethod === 'store_pickup' && (
                <div className="p-4 rounded-2xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs text-[#2E7D32] space-y-1">
                  <p className="font-bold">📍 Store Pickup Location:</p>
                  <p className="text-[#1B5E20]">
                    Sayar Store, Haibargaon, Daccapatty, Nagaon, Assam 782001 (Phone: 093955 03674)
                  </p>
                  <p className="text-[11px] text-[#2E7D32]">
                    We will hold your selected sizes for instant trial and fitting at the store.
                  </p>
                </div>
              )}

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                    Customer Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anamika Baruah"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E2D9] text-xs sm:text-sm text-[#141414] focus:ring-2 focus:ring-[#C5A059]"
                    id="checkout-name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                    Mobile Phone (For Order SMS / Call) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 093955 03674"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E2D9] text-xs sm:text-sm text-[#141414] focus:ring-2 focus:ring-[#C5A059]"
                    id="checkout-phone"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                  Email Address (For e-Receipt)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E2D9] text-xs sm:text-sm text-[#141414] focus:ring-2 focus:ring-[#C5A059]"
                  id="checkout-email"
                />
              </div>

              {/* Address Fields if Home Delivery */}
              {deliveryMethod === 'home' && (
                <>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      Street Address / House No. / Landmark *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. House #14, Near Daccapatty Main Road"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E2D9] text-xs sm:text-sm text-[#141414] focus:ring-2 focus:ring-[#C5A059]"
                      id="checkout-address"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                        City / Town
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E2D9] text-xs text-[#141414]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E2D9] text-xs text-[#141414]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                        Pincode *
                      </label>
                      <input
                        type="text"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="782001"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E8E2D9] text-xs text-[#141414]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="pt-4 border-t border-[#E8E2D9] flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#7A7368]">Payable Amount</p>
                  <p className="text-lg font-bold text-[#141414]">
                    ₹{finalTotal.toLocaleString('en-IN')}
                  </p>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#141414] text-white hover:bg-[#C5A059] hover:text-[#141414] font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
                  id="checkout-continue-payment-btn"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Payment & Order Review */}
          {step === 'payment' && (
            <div className="space-y-5">
              
              {/* Order Items Preview */}
              <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9] space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#141414]">
                  Order Items ({cart.reduce((t, i) => t + i.quantity, 0)})
                </p>
                <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-xs py-1 border-b border-[#F4EFEB] last:border-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <img src={item.product.image} alt={item.product.name} className="w-8 h-10 object-cover rounded" />
                        <div className="truncate">
                          <p className="font-semibold text-[#141414] truncate">{item.product.name}</p>
                          <p className="text-[10px] text-[#7A7368]">
                            Size: {item.selectedSize} • Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-bold text-[#141414] shrink-0 font-mono">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-2">
                  Select Payment Method
                </label>
                <div className="space-y-2">
                  <label className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'cod' ? 'border-[#141414] bg-[#FAF4EB] ring-1 ring-[#141414]' : 'border-[#E8E2D9] bg-white'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-[#141414]"
                      />
                      <div>
                        <p className="text-xs font-bold text-[#141414]">Cash on Delivery (COD)</p>
                        <p className="text-[11px] text-[#7A7368]">Pay in cash upon doorstep delivery</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#2E7D32] font-semibold">Recommended</span>
                  </label>

                  <label className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'upi' ? 'border-[#141414] bg-[#FAF4EB] ring-1 ring-[#141414]' : 'border-[#E8E2D9] bg-white'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="accent-[#141414]"
                      />
                      <div>
                        <p className="text-xs font-bold text-[#141414]">UPI on Delivery / QR Scan</p>
                        <p className="text-[11px] text-[#7A7368]">Scan QR with GPay, PhonePe, Paytm</p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#8C6D2B] font-semibold">Instant UPI</span>
                  </label>

                  {deliveryMethod === 'store_pickup' && (
                    <label className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'store_pay' ? 'border-[#141414] bg-[#FAF4EB] ring-1 ring-[#141414]' : 'border-[#E8E2D9] bg-white'
                    }`}>
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'store_pay'}
                          onChange={() => setPaymentMethod('store_pay')}
                          className="accent-[#141414]"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#141414]">Pay at Sayar Store Counter</p>
                          <p className="text-[11px] text-[#7A7368]">Pay via Card/Cash/UPI during store pickup</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#8C6D2B] font-semibold">In-Store</span>
                    </label>
                  )}
                </div>
              </div>

              {/* Price Calculation Summary */}
              <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9] space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-[#2E7D32]">
                    <span>Discount ({couponCode})</span>
                    <span className="font-mono">-₹{appliedDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping & Handling</span>
                  <span className="font-mono">{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#141414] pt-2 border-t border-[#F2ECE4]">
                  <span>Total Amount</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setStep('details')}
                  className="px-4 py-2.5 text-xs font-semibold text-[#7A7368] hover:bg-[#F2ECE4] rounded-xl"
                >
                  Back to Details
                </button>

                <button
                  onClick={handlePlaceOrder}
                  className="px-8 py-3.5 rounded-xl bg-[#141414] text-white hover:bg-[#2E7D32] font-semibold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2 cursor-pointer"
                  id="checkout-confirm-order-btn"
                >
                  <Sparkles className="w-4 h-4 text-[#C5A059]" />
                  <span>Confirm Order (₹{finalTotal.toLocaleString('en-IN')})</span>
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: Order Success Screen */}
          {step === 'success' && completedOrder && (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mx-auto shadow-sm animate-bounce-subtle">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8]">
                  Order ID: {completedOrder.orderId}
                </span>
                <h3 className="font-editorial text-3xl font-bold text-[#141414] mt-2">
                  Order Successfully Placed!
                </h3>
                <p className="text-xs text-[#554F46] max-w-md mx-auto mt-1 leading-relaxed">
                  Thank you, <strong>{completedOrder.customer.name}</strong>. Your clothing order has been registered at Sayar Store (Haibargaon, Nagaon).
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#E8E2D9] text-left text-xs space-y-3 max-w-lg mx-auto">
                <div className="flex justify-between pb-2 border-b border-[#F2ECE4]">
                  <div>
                    <p className="font-bold text-[#141414]">Delivery Mode:</p>
                    <p className="text-[#6B655D]">
                      {completedOrder.deliveryMethod === 'home'
                        ? `Home Delivery to ${completedOrder.customer.city}, ${completedOrder.customer.state}`
                        : 'Store Pickup at Haibargaon, Nagaon'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#141414]">Payment:</p>
                    <p className="uppercase font-mono text-[#8C6D2B]">
                      {completedOrder.paymentMethod}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="font-bold text-[#141414] mb-1">Ordered Apparel:</p>
                  <div className="space-y-1">
                    {completedOrder.items.map((it: any) => (
                      <div key={it.id} className="flex justify-between text-[#554F46]">
                        <span>{it.quantity}x {it.product.name} ({it.selectedSize})</span>
                        <span className="font-mono font-semibold">
                          ₹{(it.product.price * it.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#F2ECE4] flex justify-between font-bold text-sm text-[#141414]">
                  <span>Total Amount Paid / Payable:</span>
                  <span>₹{completedOrder.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handlePrint}
                  className="px-5 py-2.5 rounded-xl border border-[#DDD4C5] bg-white text-[#141414] hover:bg-[#FAF4EB] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  id="checkout-print-receipt-btn"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>

                <button
                  onClick={() => setCheckoutModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#141414] text-white hover:bg-[#C5A059] hover:text-[#141414] text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                  id="checkout-finish-btn"
                >
                  Continue Shopping
                </button>
              </div>

              <p className="text-[11px] text-[#7A7368] pt-2">
                For questions regarding your order, please call Sayar Store directly at <strong>093955 03674</strong>.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
