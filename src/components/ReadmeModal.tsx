import React, { useState } from 'react';
import {
  X,
  FileText,
  Copy,
  Check,
  Code2,
  Sparkles,
  BookOpen,
  MapPin,
  Phone,
  Tag,
  Layers,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ReadmeModal: React.FC = () => {
  const { readmeModalOpen, setReadmeModalOpen, showToast } = useShop();
  const [activeTab, setActiveTab] = useState<'rendered' | 'raw'>('rendered');
  const [copied, setCopied] = useState(false);

  if (!readmeModalOpen) return null;

  const rawMarkdown = `# 🛍️ Sayar Store — Contemporary & Ethnic Clothing Destination

> **"Fashion That Fits Your Story"**  
> *Haibargaon, Daccapatty, Nagaon, Assam 782001, India*  
> 📞 **Store Helpline:** 093955 03674 | ⭐ **Google Rating:** 3.8 ★ (971 Verified Reviews)

---

## 📖 Overview
**Sayar Store** is an artisanal and contemporary e-commerce fashion web application built for the premier clothing boutique located at **Haibargaon, Daccapatty, Nagaon, Assam**. The storefront celebrates authentic Assamese handwoven heritage (Muga Silk, Eri Silk, Paat Silk, Chanderi) alongside tailored men's sartorial linen wear, festive ethnic collections, and everyday wardrobe essentials for Women, Men, and Kids.

---

## 🌟 Key Features
- **👗 Curated Fashion Catalogue**: Women, Men, Kids, Ethnic, Western, and Festive apparel.
- **🔍 Quick View & Instant Search (⌘K)**: Deep product inspection with fabric specifications and sizing guide.
- **🛍️ Bag & Wishlist Engine**: Slide-over cart with free delivery meter and coupon system (SAYAR10, FESTIVE500).
- **💳 Multi-Step Checkout**: In-store pickup in Haibargaon or home delivery across Assam & India, with COD, UPI QR scan, and printable receipts.
- **📍 Real Nagaon Store Details**: Live Google map visualizer, direct call triggers (093955 03674), and 971 verified Google reviews.

---

## 🛠️ Tech Stack & Architecture
- **Frontend Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 with bespoke editorial serif typography
- **State Management**: React Context API (ShopContext) with localStorage persistence
- **Icons & Animation**: Lucide React & Motion

---

## 🏷️ Test Coupons
- **SAYAR10** or **NAGAON10**: 10% Festive Discount on entire order.
- **FESTIVE500**: Flat ₹500 discount on orders above ₹2,999.
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawMarkdown);
    setCopied(true);
    showToast('README.md copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-3 sm:p-6 md:p-10 flex justify-center items-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setReadmeModalOpen(false)}
      />

      <div className="relative w-full max-w-4xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#E8E2D9] overflow-hidden z-10 max-h-[92vh] flex flex-col animate-fadeIn">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E8E2D9] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#141414] text-[#C5A059] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#141414]">
                  README.md Documentation
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8]">
                  v1.0.0
                </span>
              </div>
              <p className="text-[11px] font-mono text-[#7A7368]">
                Sayar Store • Haibargaon, Nagaon, Assam
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Switcher Tabs */}
            <div className="flex bg-[#EFE8DE] p-0.5 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setActiveTab('rendered')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === 'rendered'
                    ? 'bg-white text-[#141414] shadow-sm'
                    : 'text-[#6B655D] hover:text-[#141414]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Formatted View</span>
              </button>
              <button
                onClick={() => setActiveTab('raw')}
                className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === 'raw'
                    ? 'bg-white text-[#141414] shadow-sm'
                    : 'text-[#6B655D] hover:text-[#141414]'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Raw Markdown</span>
              </button>
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-xl border border-[#DDD4C5] bg-white hover:bg-[#FAF4EB] text-xs font-medium text-[#141414] flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Copy README Markdown"
              id="readme-copy-btn"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2E7D32]" />
                  <span className="text-[#2E7D32] hidden sm:inline font-semibold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#7A7368]" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>

            {/* Close */}
            <button
              onClick={() => setReadmeModalOpen(false)}
              className="p-2 rounded-full hover:bg-[#F2ECE4] text-[#141414] transition-colors"
              id="readme-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 overflow-y-auto flex-1 text-[#2D2A26]">
          {activeTab === 'raw' ? (
            <div className="relative">
              <pre className="p-5 rounded-2xl bg-[#141414] text-[#E8DFD5] font-mono text-xs overflow-x-auto leading-relaxed border border-[#2A2724]">
                {rawMarkdown}
              </pre>
            </div>
          ) : (
            <div className="space-y-8 max-w-3xl mx-auto">
              {/* Title & Badge Banner */}
              <div className="p-6 rounded-2xl bg-white border border-[#E8E2D9] shadow-sm">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8] mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Official Project Documentation</span>
                </div>

                <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#141414] mb-2">
                  Sayar Store — Clothing & Fashion Boutique
                </h1>
                <p className="text-sm text-[#7A7368] font-mono italic">
                  "Fashion That Fits Your Story"
                </p>

                {/* Badges / Key Metadata */}
                <div className="flex flex-wrap gap-2.5 mt-4 pt-4 border-t border-[#F2ECE4] text-xs">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E8E2D9] text-[#141414] font-medium">
                    <MapPin className="w-3 h-3 text-[#C5A059]" />
                    Haibargaon, Nagaon, Assam 782001
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E8E2D9] text-[#141414] font-medium">
                    <Phone className="w-3 h-3 text-[#C5A059]" />
                    093955 03674
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E8E2D9] text-[#141414] font-medium">
                    ⭐ 3.8 / 5.0 (971 Reviews)
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] font-medium">
                    Online & In-Store
                  </span>
                </div>
              </div>

              {/* Section 1: Overview */}
              <div className="space-y-3">
                <h2 className="font-editorial text-2xl font-bold text-[#141414] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#C5A059]" />
                  <span>1. Overview & Brand Identity</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#554F46] leading-relaxed">
                  <strong>Sayar Store</strong> is an artisanal clothing boutique rooted in <strong>Haibargaon, Daccapatty, Nagaon, Assam</strong>. Designed with a luxury editorial aesthetic, the web application combines Assamese traditional handlooms (Muga, Paat, and Eri Silk) with contemporary menswear, festive lehengas, kids' traditional attire, and breathable linen essentials.
                </p>
              </div>

              {/* Section 2: Storefront Capabilities */}
              <div className="space-y-4">
                <h2 className="font-editorial text-2xl font-bold text-[#141414] flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
                  <span>2. Core Storefront Features</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      👗 Product Catalogue & Filters
                    </h3>
                    <p className="text-xs text-[#6B655D] leading-relaxed">
                      Instant filtering across Women, Men, Kids, Ethnic, Western, and Festive apparel. Includes size swatches, price sliders, and multi-column grid view toggle.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      🔍 Quick View & Search (⌘K)
                    </h3>
                    <p className="text-xs text-[#6B655D] leading-relaxed">
                      High-resolution image gallery, color selectors, detailed fabric composition, wash care instructions, and direct store helpline triggers.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      🛍️ Shopping Bag & Coupons
                    </h3>
                    <p className="text-xs text-[#6B655D] leading-relaxed">
                      Slide-out drawer with real-time quantity controls, free delivery progress bar, and promo code verification (e.g. <code>SAYAR10</code>, <code>FESTIVE500</code>).
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9]">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                      💳 Checkout & Delivery Modes
                    </h3>
                    <p className="text-xs text-[#6B655D] leading-relaxed">
                      Supports both Home Delivery and In-Store Pickup in Haibargaon. Payment options include Cash on Delivery, Instant UPI QR scan, and Counter Payment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 3: Architecture & Tech Stack */}
              <div className="space-y-3">
                <h2 className="font-editorial text-2xl font-bold text-[#141414] flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#C5A059]" />
                  <span>3. Architecture & Tech Stack</span>
                </h2>
                <div className="p-4 rounded-2xl bg-white border border-[#E8E2D9] space-y-2 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <p><strong>Frontend:</strong> React 19 + TypeScript + Vite 6</p>
                    <p><strong>Styling:</strong> Tailwind CSS v4</p>
                    <p><strong>State Management:</strong> React Context + LocalStorage</p>
                    <p><strong>Typography:</strong> Playfair Display & Cormorant Garamond</p>
                    <p><strong>Icons:</strong> Lucide React</p>
                    <p><strong>Animations:</strong> Motion / CSS transitions</p>
                  </div>
                </div>
              </div>

              {/* Section 4: Promo Codes */}
              <div className="space-y-3">
                <h2 className="font-editorial text-2xl font-bold text-[#141414] flex items-center gap-2">
                  <Tag className="w-5 h-5 text-[#C5A059]" />
                  <span>4. Promo Coupons</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#FAF4EB] border border-[#E8DFC8] text-xs">
                    <p className="font-mono font-bold text-[#8C6D2B]">SAYAR10 / NAGAON10</p>
                    <p className="text-[#6B655D] mt-0.5">10% discount on entire cart order</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FAF4EB] border border-[#E8DFC8] text-xs">
                    <p className="font-mono font-bold text-[#8C6D2B]">FESTIVE500</p>
                    <p className="text-[#6B655D] mt-0.5">Flat ₹500 discount on orders ₹2,999+</p>
                  </div>
                </div>
              </div>

              {/* Section 5: Store Address */}
              <div className="p-5 rounded-2xl bg-[#141414] text-white space-y-3">
                <h3 className="font-editorial text-xl font-bold text-[#E6C887]">
                  Sayar Store Location & Support
                </h3>
                <p className="text-xs text-[#A39B8E] leading-relaxed">
                  Haibargaon, Daccapatty, Nagaon, Assam 782001, India<br />
                  Phone: <strong>093955 03674</strong> | Open 7 days a week
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sayar+Store+Haibargaon+Daccapatty+Nagaon+Assam+782001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C5A059] font-bold hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-[#E8E2D9] flex items-center justify-between text-xs text-[#7A7368]">
          <span>README.md • Sayar Store Nagaon</span>
          <button
            onClick={() => setReadmeModalOpen(false)}
            className="px-5 py-2 rounded-xl bg-[#141414] text-white text-xs font-semibold hover:bg-[#C5A059] hover:text-[#141414] transition-all cursor-pointer"
            id="readme-close-bottom-btn"
          >
            Close Documentation
          </button>
        </div>
      </div>
    </div>
  );
};
