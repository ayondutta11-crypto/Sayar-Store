# 🛍️ Sayar Store — Contemporary & Ethnic Clothing Destination

> **"Fashion That Fits Your Story"**  
> *Haibargaon, Daccapatty, Nagaon, Assam 782001, India*  
> 📞 **Store Helpline:** [093955 03674](tel:09395503674) | ⭐ **Google Rating:** 3.8 ★ (971 Verified Reviews)

---

## 📖 Overview

**Sayar Store** is an artisanal and contemporary e-commerce fashion web application built for the premier clothing boutique located at **Haibargaon, Daccapatty, Nagaon, Assam**. The storefront celebrates authentic Assamese handwoven heritage (Muga Silk, Eri Silk, Paat Silk, Chanderi) alongside tailored men's sartorial linen wear, festive ethnic collections, and everyday wardrobe essentials for Women, Men, and Kids.

---

## 🌟 Key Features

### 1. 👗 Curated Fashion Catalogue & Product Grid
- **Multi-Category Filtering**: Women, Men, Kids, Ethnic, Western, and Festive apparel.
- **Dynamic Price Range & Size Filters**: Filter by size (`XS` to `XXL`, `38` to `44`), in-stock availability, and specific fabric types.
- **Sorting Options**: Sort by *Featured / Bestsellers*, *New Arrivals*, *Price (Low to High / High to Low)*, and *Customer Rating*.
- **Interactive View Modes**: Responsive 2-column, 3-column, and 4-column grid switches.

### 2. 🔍 Quick View & Instant Search
- **Live Search Modal (`⌘K` / `Ctrl+K`)**: Instant search across titles, categories, fabrics, and tags with popular search chips.
- **Product Quick View**: High-resolution image galleries, size pickers, color swatches, detailed fabric descriptions, and in-store fitting advisories.

### 3. 🛍️ Bag, Wishlist & Seamless Checkout
- **Slide-out Shopping Bag**: Real-time quantity adjustments, free delivery meter (threshold: ₹2,499), and promo coupon engine (`SAYAR10`, `FESTIVE500`).
- **Saved Wishlist**: Persistent client-side wishlist with 1-click "Move to Bag" capability.
- **Multi-Step Checkout Flow**:
  - **Delivery Modes**: Home Delivery (across Assam & Pan-India) and In-Store Pickup at Haibargaon, Nagaon.
  - **Payment Options**: Cash on Delivery (COD), Instant UPI QR scan, and In-Store Payment at the counter.
  - **Printable Order Receipt**: Clean receipt breakdown with unique order tracking IDs.

### 4. 📍 Authentic Local Store Info & Nagaon Heritage
- **Physical Store Details**: Haibargaon, Daccapatty, Nagaon, Assam 782001.
- **One-Tap Actions**: Direct call button (`093955 03674`) and Google Maps directions link.
- **Verified Reviews Section**: Live presentation of 971 customer reviews and an interactive "Write a Review" feature.
- **In-App Interactive Documentation**: Live embedded README viewer accessible directly from the header and footer.

---

## 🛠️ Tech Stack & Architecture

- **Frontend Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4 with bespoke editorial serif typography and custom warm neutral color scheme
- **Icons**: Lucide React (`lucide-react`)
- **Animation**: Motion (`motion/react`) & smooth CSS micro-interactions
- **State Management**: React Context API (`ShopContext`) with `localStorage` synchronization for cart & wishlist items
- **Build Tool**: Vite 6

---

## 📁 Directory Structure

```text
├── src/
│   ├── components/
│   │   ├── AnnouncementBar.tsx    # Sticky top notification banner with phone & promo
│   │   ├── BrandStory.tsx         # Nagaon heritage story & craftsmanship highlights
│   │   ├── CartDrawer.tsx         # Slide-over shopping bag with coupon system
│   │   ├── CheckoutModal.tsx      # Multi-step checkout & printable receipt
│   │   ├── ContactSection.tsx     # Customer inquiry form & store helpline
│   │   ├── CuratedCollections.tsx # Magazine-style visual collection cards
│   │   ├── Footer.tsx             # Complete store footer with hours & links
│   │   ├── Hero.tsx               # High-impact editorial hero carousel
│   │   ├── Navbar.tsx             # Responsive header with live search & badges
│   │   ├── NewArrivals.tsx        # Highlighted seasonal releases
│   │   ├── ProductCard.tsx        # Luxury product cards with hover preview
│   │   ├── ProductGrid.tsx        # Interactive catalogue with filters & sort
│   │   ├── QuickViewModal.tsx     # Deep-dive product preview & size picker
│   │   ├── ReadmeModal.tsx        # In-app README / Documentation viewer
│   │   ├── ReviewsSection.tsx     # Google review rating breakdown (3.8★ / 971 reviews)
│   │   ├── SearchModal.tsx        # Command palette & instant search
│   │   ├── StoreLocation.tsx      # Haibargaon, Nagaon address & visual map
│   │   ├── Toast.tsx              # Unobtrusive alert notifications
│   │   ├── WhyChooseUs.tsx        # Value propositions & service pillars
│   │   └── WishlistDrawer.tsx     # Saved favorites drawer
│   ├── context/
│   │   └── ShopContext.tsx        # Global shop state, cart, wishlist, & modals
│   ├── data/
│   │   └── products.ts            # Detailed product catalogue with Assamese silks & linens
│   ├── types/
│   │   └── index.ts               # Shared TypeScript models & interfaces
│   ├── App.tsx                    # Main app layout
│   ├── index.css                  # Global styles & Tailwind imports
│   └── main.tsx                   # React root entry point
├── metadata.json                  # Applet metadata
├── package.json                   # Dependencies & scripts
├── tsconfig.json                  # TypeScript config
└── README.md                      # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or bun

### Installation
```bash
# Clone the repository and navigate to root
cd sayar-store

# Install dependencies
npm install

# Start local development server (runs on port 3000)
npm run dev
```

### Production Build & GitHub Pages
```bash
# Compile and bundle static files into dist/
npm run build

# The Vite config is configured with base: './' for seamless GitHub Pages subpath deployment.
```

### 🌐 Deploying to GitHub Pages
1. Push your repository to GitHub.
2. Go to **Settings > Pages** in your GitHub repository.
3. Under **Build and deployment > Source**, select **GitHub Actions** (or select the **Deploy to GitHub Pages** automated workflow included in `.github/workflows/deploy.yml`).
4. Your site will automatically build and publish with relative asset paths.

---

## 🏷️ Available Promo Coupons

You can test the checkout discount system with these codes in the Shopping Bag:
- **`SAYAR10`** or **`NAGAON10`**: 10% Festive Discount on entire order.
- **`FESTIVE500`**: Flat ₹500 discount on orders above ₹2,999.

---

## 📞 Store Contact & Support

- **Store Name**: Sayar Store
- **Address**: Haibargaon, Daccapatty, Nagaon, Assam 782001, India
- **Phone**: `+91 93955 03674` / `093955 03674`
- **Category**: Clothing & Fashion Boutique
- **Reputation**: 3.8 ★ / 5.0 (971 verified Google reviews)
