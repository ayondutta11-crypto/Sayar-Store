import React from 'react';
import { ShopProvider } from './context/ShopContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CuratedCollections } from './components/CuratedCollections';
import { BrandStory } from './components/BrandStory';
import { ProductGrid } from './components/ProductGrid';
import { NewArrivals } from './components/NewArrivals';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ReviewsSection } from './components/ReviewsSection';
import { StoreLocation } from './components/StoreLocation';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { QuickViewModal } from './components/QuickViewModal';
import { CheckoutModal } from './components/CheckoutModal';
import { ReadmeModal } from './components/ReadmeModal';
import { Toast } from './components/Toast';

export function App() {
  return (
    <ShopProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1A1A1A]">
        {/* Top Header & Navigation */}
        <AnnouncementBar />
        <Navbar />

        {/* Main Storefront Sections */}
        <main className="flex-grow">
          {/* Section 1: Hero Showcase */}
          <Hero />

          {/* Section 2: Curated Editorial Collections */}
          <CuratedCollections />

          {/* Section 3: Brand Story & Ethos (Haibargaon, Nagaon) */}
          <BrandStory />

          {/* Section 4: Full Interactive Shop / Product Grid */}
          <ProductGrid />

          {/* Section 5: New Arrivals Spotlight */}
          <NewArrivals />

          {/* Section 6: Why Choose Sayar Store Pillars */}
          <WhyChooseUs />

          {/* Section 7: Google Reviews & Customer Feedback (3.8★ / 971 reviews) */}
          <ReviewsSection />

          {/* Section 8: Store Location & Visiting Info */}
          <StoreLocation />

          {/* Section 9: Inquiries & Contact Form */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Overlays, Drawers & Modals */}
        <CartDrawer />
        <WishlistDrawer />
        <SearchModal />
        <QuickViewModal />
        <CheckoutModal />
        <ReadmeModal />
        <Toast />
      </div>
    </ShopProvider>
  );
}

export default App;
