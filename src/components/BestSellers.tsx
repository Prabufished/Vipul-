import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, ShoppingBag, Eye, Zap, ShieldCheck, Flame, CheckCircle, X } from 'lucide-react';
import { Product } from '../types';
import { PRESET_PRODUCTS } from '../data/products';

interface BestSellersProps {
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

// Simulated real-time buyers for local social proof tick (psychology of human desire)
const BUYER_SIMULATIONS = [
  { name: 'Sarah M.', city: 'Austin, TX', product: "Personalized IND Jersey Basketball Neon Artwork", ago: '2 mins ago', signId: 'ind-jersey-best-seller' },
  { name: 'David K.', city: 'Chicago, IL', product: "Guitar-Playing Cowboy Neon Sign", ago: '4 mins ago', signId: 'guitar-playing-cowboy' },
  { name: 'Jessica P.', city: 'Miami, FL', product: "Palm Tree Neon Sign - Multicolor", ago: '1 min ago', signId: 'palm-tree-best-seller' },
  { name: 'Thomas L.', city: 'Denver, CO', product: "Howdy Neon Sign", ago: '7 mins ago', signId: 'howdy-sign' },
  { name: 'Emily B.', city: 'Nashville, TN', product: "Cowboy Guitar & Hat Neon Sign", ago: '3 mins ago', signId: 'cowboy-guitar-hat' },
  { name: 'Michael S.', city: 'Phoenix, AZ', product: "ApeX Neon Artwork", ago: '9 mins ago', signId: 'apex-neon' },
  { name: 'Chloe F.', city: 'New York, NY', product: "Chic Diva Neon Artwork", ago: '5 mins ago', signId: 'chic-diva' },
  { name: 'Daniel R.', city: 'Seattle, WA', product: "Rainbow with Cloud Neon Sign", ago: '12 mins ago', signId: 'rainbow-cloud-neon' },
  { name: 'Olivia H.', city: 'Dallas, TX', product: "Slay Queen Neon Sign", ago: '1 min ago', signId: 'slay-queen-best-seller' }
];

export default function BestSellers({ onAddToCart, onSelectProduct }: BestSellersProps) {
  // Tabs representing exact user images categories
  const categories = [
    { id: 'Neon Sign Gifts', label: 'Neon Sign Gifts' },
    { id: 'Cowboy Neon Sign', label: 'Cowboy Neon Sign' },
    { id: 'Gen Z Neon Signs', label: 'Gen Z Neon Signs' },
    { id: 'Kids Neon Signs', label: 'Kids Neon Signs' }
  ];

  const [activeTab, setActiveTab] = useState('Neon Sign Gifts');
  const [countdown, setCountdown] = useState({ hours: 2, minutes: 14, seconds: 35 });
  const [showToast, setShowToast] = useState(false);
  const [toastContent, setToastContent] = useState(BUYER_SIMULATIONS[0]);
  const [toastIndex, setToastIndex] = useState(0);

  // Filter products by active categorized tags
  const currentProducts = PRESET_PRODUCTS.filter(p => 
    p.tags?.some(tag => tag.toLowerCase() === activeTab.toLowerCase())
  );

  const carouselRef = useRef<HTMLDivElement>(null);

  // 1. Countdown timer effect (Urgency & Scarcity trigger)
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 2, minutes: 14, seconds: 59 }; // Loop back for prototype
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. Dynamic Social Proof Purchase Toast effect (Mimetic desire trigger)
  useEffect(() => {
    // Show toast after 6 seconds
    const startTimeout = setTimeout(() => {
      setToastContent(BUYER_SIMULATIONS[0]);
      setShowToast(true);
    }, 6000);

    // Keep ticking every 18 seconds
    const interval = setInterval(() => {
      setShowToast(false);
      setTimeout(() => {
        const nextIdx = (toastIndex + 1) % BUYER_SIMULATIONS.length;
        setToastIndex(nextIdx);
        setToastContent(BUYER_SIMULATIONS[nextIdx]);
        setShowToast(true);
      }, 800);
    }, 18000);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
    };
  }, [toastIndex]);

  // Handle manual scroll controls for slider Snap viewports
  const handleScroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollOffset = direction === 'left' ? -380 : 380;
      carouselRef.current.scrollBy({
        left: scrollOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="bg-slate-50 py-16 relative overflow-hidden border-b border-t border-slate-100" id="best-sellers-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* FLASH URGENCY TOP BAR BANNER (Psychology: Loss Aversion) */}
        <div className="bg-gradient-to-r from-slate-900 via-pink-900 to-indigo-950 text-white rounded-2xl p-4.5 mb-12 shadow-md border border-pink-500/20 flex flex-col md:flex-row items-center justify-between gap-4 animate-pulse-slow">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-pink-500 rounded-lg shrink-0 flex items-center justify-center">
              <Zap className="h-5 w-5 text-white animate-bounce" />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase font-mono tracking-wide leading-none">FLASH SALE ACTIVATED: 20% OFF ALL BEST SELLERS</h4>
              <p className="text-[11px] text-pink-200 mt-1 font-semibold leading-relaxed">No coupon code required. Discount configured automatically inside checkout form + Free insured overnight express delivery.</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 bg-slate-900/50 px-4.5 py-2.5 rounded-xl border border-white/10 shrink-0">
            <span className="text-[10px] font-bold text-slate-400 font-mono tracking-widest uppercase">Glow Ends In:</span>
            <div className="flex items-center gap-1 font-mono text-xs font-black text-white select-none">
              <span className="bg-pink-500 px-2 py-0.5 rounded-md text-white">{String(countdown.hours).padStart(2, '0')}</span>:
              <span className="bg-pink-500 px-2 py-0.5 rounded-md text-white">{String(countdown.minutes).padStart(2, '0')}</span>:
              <span className="bg-pink-500 px-2 py-0.5 rounded-md text-white">{String(countdown.seconds).padStart(2, '0')}</span>
            </div>
          </div>
        </div>

        {/* SECTION HEADER BLOCK */}
        <div className="mb-8 flex items-center justify-between gap-4" id="best-sellers-heading-row">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-pink-500 animate-ping"></span>
              <span className="text-[10px] uppercase font-bold text-pink-500 tracking-widest font-mono">LIVE BEST-SELLING CHARTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1 bg-clip-text bg-gradient-to-r from-slate-950 via-slate-800 to-indigo-950">
              Our Best Sellers
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Nav Arrows */}
            <div className="flex items-center gap-2" id="carousel-arrows-container">
              <button
                onClick={() => handleScroll('left')}
                className="p-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-full cursor-pointer shadow-xs hover:shadow-md transition active:scale-95"
                title="Scroll Left"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={() => handleScroll('right')}
                className="p-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-full cursor-pointer shadow-xs hover:shadow-md transition active:scale-95"
                title="Scroll Right"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
            {/* View All */}
            <span className="text-xs font-mono font-black border-l border-slate-200 pl-4 text-pink-500 hover:text-pink-600 uppercase tracking-widest cursor-pointer select-none">
              View all
            </span>
          </div>
        </div>

        {/* PILL FILTERS (STYLING EXACTLY LIKE SCREENS) */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none mb-10 pb-2 border-b border-slate-200/50" id="best-sellers-filters">
          {categories.map((cat) => {
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveTab(cat.id);
                  // Scroll back to starts on tab changes
                  if (carouselRef.current) carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`px-5 py-2.5 rounded-lg font-sans text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-pink-500 text-white shadow-md shadow-pink-500/20 translate-y-[-1px]'
                    : 'text-slate-500 hover:text-slate-850 hover:bg-slate-100 bg-transparent border-none font-medium'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* PRODUCTS SWIPABLE HORIZONTAL CAROUSEL (Psychology: Tangibility, interactive discovery) */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-none pb-4"
          style={{ WebkitOverflowScrolling: 'touch' }}
          id="best-sellers-carousel-wrapper"
        >
          {currentProducts.map((p) => {
            const hasDiscount = p.salePrice !== undefined;
            // Simulated scarcity variables
            const mockViewers = Math.floor(11 + (p.reviewCount % 12));
            const mockInStock = Math.max(2, (p.reviewCount % 8));

            return (
              <div
                key={p.id}
                className="min-w-[270px] sm:min-w-[300px] md:min-w-[320px] max-w-[320px] bg-white border border-slate-150/60 rounded-2xl p-3 flex flex-col justify-between group snap-start hover:shadow-xl transition-all duration-300 relative shrink-0"
              >
                {/* Sale label floating badge left - matches screenshot */}
                {hasDiscount && (
                  <span className="absolute top-5 left-5 bg-pink-500 text-white font-mono font-black text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-sm z-10 shadow-xs">
                    Sale
                  </span>
                )}

                {/* Aesthetic Vertical Framing Box */}
                <div 
                  onClick={() => onSelectProduct(p)} 
                  className="relative overflow-hidden aspect-[4/5] bg-slate-900 rounded-xl cursor-pointer"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500 brightness-95 text-white"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback visual illustration if Unsplash blocks
                      e.currentTarget.src = "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600";
                    }}
                  />
                  {/* Glowing Overlay border effect (triggers luxury feeling) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4">
                    <div className="flex justify-center gap-2.5 mb-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProduct(p);
                        }}
                        className="bg-white hover:bg-slate-100 text-slate-800 font-bold px-4 py-2 rounded-lg text-[11px] font-mono shadow-md flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" /> Customize Details
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(p);
                        }}
                        className="bg-pink-500 hover:bg-pink-650 text-white font-bold px-4 py-2 rounded-lg text-[11px] font-mono shadow-md flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Quick Add
                      </button>
                    </div>
                  </div>
                </div>

                {/* PRODUCT TEXT METRICS & BUY BOX */}
                <div className="pt-3.5 pb-2 px-1 text-center sm:text-left flex flex-col justify-between flex-1">
                  <div>
                    {/* Name - keeps responsive look of user screens */}
                    <h3 
                      onClick={() => onSelectProduct(p)} 
                      className="text-xs sm:text-xs font-semibold text-slate-700 hover:text-pink-500 transition cursor-pointer line-clamp-2 h-8 leading-snug mt-1 font-sans text-center"
                    >
                      {p.name}
                    </h3>

                    {/* Highly polished Rating Container - MATCHES SCREENSHOT */}
                    <div className="flex items-center justify-center gap-1.5 mt-2 text-[10.5px] font-sans font-medium h-6">
                      <span className="text-xs font-black text-slate-900 font-mono">4.8</span>
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3.2 w-3.2 fill-current" />
                        ))}
                      </div>
                      
                      {/* Integrated blue-shield YOTPO. widget block */}
                      <span className="inline-flex items-center gap-0.5 bg-blue-50 text-[9px] text-blue-600 border border-blue-100 font-black tracking-widest px-1.5 py-0.5 rounded-sm uppercase font-mono select-none">
                        YOTPO.
                      </span>
                    </div>

                    {/* Pricing Box - MATCHES SCREENSHOT EXACTLY */}
                    <div className="mt-3 flex flex-col items-center justify-center font-sans gap-0.5">
                      <span className="text-xs font-bold text-pink-500 font-sans tracking-wide">
                        From <span className="text-sm font-extrabold font-mono">${p.salePrice ? p.salePrice.toFixed(2) : p.basePrice.toFixed(2)} USD</span>
                      </span>
                      {hasDiscount && (
                        <span className="text-[11px] text-slate-400 line-through font-mono">
                          ${p.basePrice?.toFixed(2)} USD
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Dynamic badge inside cards logic */}
                  <div className="mt-3.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>Pre-Designed Art</span>
                    <span className="text-emerald-500 font-bold">100% Insured</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ROW OF CORE TRUST BENEFITS FOR SHOPPING PSYCHOLOGY */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="shopping-guarantees-grid">
          <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-start gap-3.5 hover:shadow-xs transition">
            <span className="text-2xl">⚡</span>
            <div>
              <h4 className="text-xs font-black uppercase text-slate-800 tracking-wide font-mono">Free Express Insured Shipping</h4>
              <p className="text-[11px] text-slate-450 mt-1 font-semibold leading-relaxed">Direct flight tracking with DHL, UPS, and FedEx. Entire package fully covered against damage.</p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-start gap-3.5 hover:shadow-xs transition">
            <span className="text-2xl">🔒</span>
            <div>
              <h4 className="text-xs font-black uppercase text-slate-800 tracking-wide font-mono">100% Breakage-Free Replacement</h4>
              <p className="text-[11px] text-slate-450 mt-1 font-semibold leading-relaxed">If anything is damaged during transport, we ship a brand new sign instantly. Zero questions asked.</p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-start gap-3.5 hover:shadow-xs transition">
            <span className="text-2xl">🔥</span>
            <div>
              <h4 className="text-xs font-black uppercase text-slate-800 tracking-wide font-mono">Included Free Dimmer Remote</h4>
              <p className="text-[11px] text-slate-450 mt-1 font-semibold leading-relaxed">Control glows, speeds, schedules, and dynamic strobe modes directly from your pillow or sofa.</p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-start gap-3.5 hover:shadow-xs transition">
            <span className="text-2xl">🛡️</span>
            <div>
              <h4 className="text-xs font-black uppercase text-slate-800 tracking-wide font-mono">3-Year Gold Warranty Plate</h4>
              <p className="text-[11px] text-slate-450 mt-1 font-semibold leading-relaxed">Backed by state-of-the-art MeanWell® energy units and durable Japanese silicon glow tubing.</p>
            </div>
          </div>
        </div>

      </div>



    </section>
  );
}
