import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Search, HelpCircle, User, Sparkles, X, Heart, Eye } from 'lucide-react';
import { Product } from '../types';
import { PRESET_PRODUCTS } from '../data/products';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: string) => void;
  activeCategory: string;
  onSelectProduct: (product: Product) => void;
  onSelectTab: (tab: 'home' | 'builder' | 'channel-letters' | 'builder-lightbox' | 'upload' | 'browse') => void;
  activeTab: string;
}

export default function Navbar({
  cartCount,
  onOpenCart,
  onSelectCategory,
  onSelectProduct,
  onSelectTab,
  activeTab,
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [promoIndex, setPromoIndex] = useState(0);
  const suggestionRef = useRef<HTMLDivElement>(null);

  const promos = [
    "🔥 EXCLUSIVE OFFER: Free Wireless Dimmer Remote with all custom signs today!",
    "✈️ FAST SHIPPING: Free express delivery worldwide on orders over $150 USD",
    "🛡️ WARRANTY ADVANTAGE: All neon signs covered under a 3-Year Ironclad Warranty",
    "⭐ EXCELLENT TRUST: 4.9/5 stars based on 10,000+ satisfied homeowners & businesses"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % promos.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Filter products by search query
  const suggestions = PRESET_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 5);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white text-slate-800 border-b border-slate-100 sticky top-0 z-50 shadow-xs" id="store-header">
      {/* Promotion Ticker Bar */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 select-none overflow-hidden text-center font-medium font-mono" id="promo-ticker">
        <div className="inline-flex items-center gap-2 animate-fade-in transition-all duration-500">
          <Sparkles className="h-3 w-3 text-yellow-400 animate-pulse" />
          <span>{promos[promoIndex]}</span>
        </div>
      </div>

      {/* Main Navbar Elements */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4" id="main-nav-container">
        {/* Brand Title Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer shrink-0" 
          onClick={() => onSelectTab('home')}
          id="brand-logo"
        >
          <span className="font-sans font-extrabold text-2xl tracking-tighter text-slate-900 flex items-center gap-1">
            CREATIVE
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-600 font-mono font-black text-3xl">NEON</span>
          </span>
          <div className="hidden sm:inline-flex px-1.5 py-0.5 bg-pink-100 text-[10px] text-pink-600 font-bold tracking-widest rounded-sm uppercase">WHITE EDITION</div>
        </div>

        {/* Integrated Real-time Search Box */}
        <div className="hidden md:block relative flex-1 max-w-md relative" ref={suggestionRef} id="nav-search-wrapper">
          <div className="relative">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search Neon Palms, Vintage Lightboxes..."
              className="w-full pl-10 pr-8 py-2 text-sm bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-slate-800 rounded-full border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              id="search-input-field"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Autocomplete Suggestions Box */}
          {showSuggestions && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-100 shadow-xl rounded-2xl overflow-hidden z-50 animate-in fade-in duration-200" id="search-autocomplete-box">
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-[11px] font-bold text-slate-400 tracking-wider uppercase font-mono">Suggested Products ({suggestions.length})</div>
              {suggestions.length > 0 ? (
                <div className="divide-y divide-slate-50">
                  {suggestions.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onSelectProduct(p);
                        setShowSuggestions(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center gap-3 p-3 hover:bg-slate-50 cursor-pointer transition"
                    >
                      <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg border border-slate-100" referrerPolicy="no-referrer" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-slate-800 truncate">{p.name}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs font-bold text-indigo-600">${p.salePrice || p.basePrice}</span>
                          {p.salePrice && <span className="text-[10px] text-slate-400 line-through">${p.basePrice}</span>}
                          <span className="text-[10px] text-emerald-600 font-medium">Ready to ship</span>
                        </div>
                      </div>
                      <Eye className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-400">
                  No preset products match your search. Use our <span className="text-pink-600 font-semibold underline cursor-pointer" onClick={() => { onSelectTab('builder'); setShowSuggestions(false); setSearchQuery(''); }}>Custom Neon Sign Builder</span> to design exactly what you want!
                </div>
              )}
            </div>
          )}
        </div>

        {/* Categories / Link actions */}
        <div className="flex items-center gap-4 sm:gap-6" id="nav-action-buttons">
          <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <button 
              onClick={() => onSelectTab('home')}
              className={`hover:text-indigo-600 transition ${activeTab === 'home' ? 'text-indigo-600 underline underline-offset-4' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => onSelectTab('builder')}
              className={`hover:text-indigo-600 transition ${activeTab === 'builder' ? 'text-indigo-600 underline underline-offset-4' : ''}`}
            >
              ✨ Create Neon
            </button>
            <button 
              onClick={() => onSelectTab('channel-letters')}
              className={`hover:text-indigo-600 transition ${activeTab === 'channel-letters' ? 'text-indigo-600 underline underline-offset-4' : ''}`}
            >
              Channel Letters
            </button>
            <button 
              onClick={() => onSelectTab('upload')}
              className={`hover:text-indigo-600 transition ${activeTab === 'upload' ? 'text-indigo-600 underline underline-offset-4' : ''}`}
            >
              Upload Design
            </button>
            <button 
              onClick={() => onSelectTab('browse')}
              className={`hover:text-indigo-600 transition ${activeTab === 'browse' ? 'text-indigo-600 underline underline-offset-4' : ''}`}
            >
              Catalog
            </button>
          </div>

          {/* Quick Help Contacts */}
          <div className="hidden sm:flex items-center gap-2 border-r border-slate-200 pr-4 shrink-0 text-slate-500 font-mono text-xs">
            <HelpCircle className="h-4 w-4" />
            <a href="tel:+18005553011" className="hover:text-indigo-600 transition">+1-800-555-NEON</a>
          </div>

          {/* Responsive search button for mobile */}
          <button 
            onClick={() => onSelectTab('browse')}
            className="md:hidden p-2 text-slate-500 hover:text-slate-800 transition"
            title="Search products"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Cart triggers */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full transition shadow-md hover:shadow-lg focus:ring-2 focus:ring-slate-300"
            id="cart-trigger-button"
            title="Open cart"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Sub-navigation category quicklinks */}
      <div className="bg-slate-50 border-t border-slate-100 py-2.5 text-xs font-semibold tracking-wide text-slate-500 uppercase overflow-x-auto scrollbar-none" id="sub-navigation">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-start sm:justify-center gap-6 sm:gap-10 shrink-0 whitespace-nowrap">
          <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-black">Quick Builder:</span>
          <button onClick={() => onSelectTab('builder')} className="hover:text-slate-900 flex items-center gap-1 text-pink-600">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-500 animate-ping"></span> 
            Neon Text Customizer
          </button>
          <button onClick={() => onSelectTab('channel-letters')} className="hover:text-slate-900">Custom Channel Letters</button>
          <button onClick={() => onSelectTab('builder-lightbox')} className="hover:text-slate-900">Double-Sided Lightboxes</button>
          <button onClick={() => onSelectTab('upload')} className="hover:text-slate-900">Sign Design Form</button>
          <button onClick={() => onSelectTab('browse')} className="hover:text-slate-900 text-indigo-600">Browse Pre-Designed Shop</button>
        </div>
      </div>
    </header>
  );
}
