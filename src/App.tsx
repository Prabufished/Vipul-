import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BestSellers from './components/BestSellers';
import NeonCustomizer from './components/NeonCustomizer';
import ChannelLettersBuilder from './components/ChannelLettersBuilder';
import LightboxBuilder from './components/LightboxBuilder';
import UploadDesign from './components/UploadDesign';
import ProductCatalog from './components/ProductCatalog';
import ProductDetail from './components/ProductDetail';
import Checkout from './components/Checkout';
import Cart from './components/Cart';
import Reviews from './components/Reviews';
import { Product, CustomSign, CartItem } from './types';
import { Heart, Mail, Phone, MapPin, Send, HelpCircle, ShieldCheck, Award } from 'lucide-react';

export default function App() {
  // Navigation layout states
  const [activeTab, setActiveTab] = useState<'home' | 'builder' | 'channel-letters' | 'builder-lightbox' | 'upload' | 'browse' | 'product-detail' | 'checkout'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart operations states
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localized persistence on bootup
  useEffect(() => {
    try {
      const persisted = localStorage.getItem('creative_neon_cart');
      if (persisted) {
        setCartItems(JSON.parse(persisted));
      }
    } catch (e) {
      console.warn("Failed to retrieve persistent cart items: ", e);
    }
  }, []);

  // Sync cart shifts back to LocalStorage
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    try {
      localStorage.setItem('creative_neon_cart', JSON.stringify(updatedCart));
    } catch (e) {
      console.warn("Failed to persist current cart: ", e);
    }
  };

  // Helper selectors
  const handleAddToCartPreset = (product: Product, qty: number = 1) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.product && item.product.id === product.id
    );

    let updated: CartItem[];
    if (existingIndex > -1) {
      updated = [...cartItems];
      updated[existingIndex].quantity += qty;
    } else {
      updated = [
        ...cartItems,
        {
          id: `preset-${product.id}-${Date.now()}`,
          product: product,
          quantity: qty,
        },
      ];
    }

    setCartItems(updated);
    saveCartToStorage(updated);
  };

  const handleAddToCartCustom = (customSign: CustomSign) => {
    const updated = [
      ...cartItems,
      {
        id: `custom-${customSign.type}-${Date.now()}`,
        customConfig: customSign,
        quantity: 1,
      },
    ];

    setCartItems(updated);
    saveCartToStorage(updated);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    const updated = cartItems
      .map((item) => {
        if (item.id === id) {
          const freshQty = item.quantity + delta;
          return { ...item, quantity: Math.max(1, freshQty) };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    setCartItems(updated);
    saveCartToStorage(updated);
  };

  const handleRemoveItem = (id: string) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    saveCartToStorage(updated);
  };

  const handleClearCart = () => {
    setCartItems([]);
    saveCartToStorage([]);
  };

  const handleSelectProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-indigo-600 selection:text-white" id="root-layout-panel">
      {/* Navbar segment */}
      <Navbar
        cartCount={currentCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={() => {}}
        activeCategory=""
        onSelectProduct={handleSelectProductDetail}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setSelectedProduct(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        activeTab={activeTab === 'product-detail' ? 'browse' : activeTab}
      />

      {/* Main viewport frame */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="animate-fade-in">
            <Hero 
              onSelectTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
            />
            
            <BestSellers 
              onAddToCart={(product) => handleAddToCartPreset(product, 1)}
              onSelectProduct={handleSelectProductDetail}
            />
            
            {/* Split specifications highlights section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-slate-100" id="brand-core-pitch">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="text-[10px] font-mono tracking-widest font-black uppercase text-indigo-650">AESTHETIC FABRICATOR LAB</span>
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2 leading-tight">
                    Double the Brightness, <br />
                    Fraction of the Energy of Glass.
                  </h2>
                  <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                    Traditional quartz neon uses 240V high-temperature electrical currents that buzz heat continuously. Our breakthrough silicon core runs on micro-engineered 12V solid transformers, generating zero ambient noise and remaining cold to touch.
                  </p>
                  
                  <div className="mt-8 flex flex-col gap-4 font-sans text-xs">
                    <div className="flex items-start gap-3">
                      <div className="p-1 h-5 w-5 bg-indigo-50 rounded-full flex items-center justify-center shrink-0">
                        <span className="h-2 w-2 rounded-full bg-indigo-600 shrink-0"></span>
                      </div>
                      <div>
                        <strong>Flame Retardant Materials:</strong> Crafted using Japanese organic silicon tubing that will never discolor, crack, or release toxic vapors.
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-1 h-5 w-5 bg-indigo-50 rounded-full flex items-center justify-center shrink-0">
                        <span className="h-2 w-2 rounded-full bg-indigo-600 shrink-0"></span>
                      </div>
                      <div>
                        <strong>Shatterproof Enclosures:</strong> Completely child-safe acrylic bounding, removing risky fragile glass filaments entirely.
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Visual mockup block */}
                <div className="relative" id="pitch-interactive-card">
                  <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-indigo-600 rounded-2xl blur-xs opacity-25"></div>
                  <div className="relative bg-slate-950 text-white rounded-2xl p-8 overflow-hidden aspect-video flex flex-col justify-between border border-slate-800">
                    <div className="absolute inset-0 bg-wall-brick opacity-5"></div>
                    <div className="flex justify-between items-center z-10 text-xs font-mono font-bold text-slate-400">
                      <span>BLUEPRINT CAD RENDER</span>
                      <span className="text-pink-500 font-extrabold flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-pink-500 animate-ping"></span> RETAIL READY
                      </span>
                    </div>
                    <div className="text-center my-8 z-10 select-none">
                      <span 
                        className="text-4xl font-extrabold tracking-widest uppercase italic block leading-normal"
                        style={{
                          fontFamily: '"Alex Brush", cursive',
                          color: '#ffffff',
                          textShadow: '0 0 5px #fff, 0 0 10px #ff3388, 0 0 25px #ff0066',
                        }}
                      >
                        Glow Your Space
                      </span>
                    </div>
                    <div className="flex justify-between items-center z-10 text-[10px] font-mono text-slate-500">
                      <span>Dimensions: 30" × 15"</span>
                      <span>12V MeanWell® Transform</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Reviews />
          </div>
        )}

        {activeTab === 'builder' && (
          <div className="animate-fade-in animate-in slide-in-from-bottom duration-350">
            <NeonCustomizer onAddToCart={handleAddToCartCustom} />
          </div>
        )}

        {activeTab === 'channel-letters' && (
          <div className="animate-fade-in">
            <ChannelLettersBuilder onAddToCart={handleAddToCartCustom} />
          </div>
        )}

        {activeTab === 'builder-lightbox' && (
          <div className="animate-fade-in">
            <LightboxBuilder onAddToCart={handleAddToCartCustom} />
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="animate-fade-in">
            <UploadDesign />
          </div>
        )}

        {activeTab === 'browse' && (
          <div className="animate-fade-in">
            <ProductCatalog
              onAddToCart={(product) => handleAddToCartPreset(product, 1)}
              onSelectProduct={handleSelectProductDetail}
            />
          </div>
        )}

        {activeTab === 'product-detail' && selectedProduct && (
          <div className="animate-fade-in">
            <ProductDetail
              product={selectedProduct}
              onBack={() => setActiveTab('browse')}
              onAddToCart={(prod, qty) => handleAddToCartPreset(prod, qty)}
            />
          </div>
        )}

        {activeTab === 'checkout' && (
          <div className="animate-fade-in">
            <Checkout
              cartItems={cartItems}
              onClearCart={handleClearCart}
              onGoHome={() => setActiveTab('home')}
            />
          </div>
        )}
      </main>

      {/* Cart Slider Drawer side template */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setActiveTab('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Global Bottom Footer component */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-16" id="site-master-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <span className="font-sans font-black text-xl tracking-tight text-white">
              CREATIVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-600 font-mono">NEON</span>
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Design high-lux, shockproof LED neon signs, professional projection lightboxes, and architectural 3D metal channel lettering kits. Hand-tested and backed by our ironclad warranty matrices.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-white font-mono mt-1 select-none">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
              <span>SSL ENCRYPTED SECURE CHANNEL</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-3 font-sans text-xs">
            <h4 className="text-xs font-semibold text-white tracking-widest uppercase font-mono mb-1">INTERACTIVE LABS</h4>
            <button onClick={() => { setActiveTab('builder'); window.scrollTo(0,0); }} className="hover:text-white transition text-left cursor-pointer">✨ Create LED Neon Text</button>
            <button onClick={() => { setActiveTab('channel-letters'); window.scrollTo(0,0); }} className="hover:text-white transition text-left cursor-pointer">3D Channel Lettering</button>
            <button onClick={() => { setActiveTab('builder-lightbox'); window.scrollTo(0,0); }} className="hover:text-white transition text-left cursor-pointer">Double-Sided Lightboxes</button>
            <button onClick={() => { setActiveTab('upload'); window.scrollTo(0,0); }} className="hover:text-white transition text-left cursor-pointer">Upload Vector Logo Graphic</button>
            <button onClick={() => { setActiveTab('browse'); window.scrollTo(0,0); }} className="hover:text-white transition text-left cursor-pointer text-indigo-455">Browse Pre-Designed Shop</button>
          </div>

          {/* Specs / Guarantees Column */}
          <div className="flex flex-col gap-3.5 text-xs">
            <h4 className="text-xs font-semibold text-white tracking-widest uppercase font-mono mb-1">OUR CORE STANDARDS</h4>
            <div className="flex items-start gap-2">
              <Award className="h-4 w-4 text-pink-500 shrink-0 mt-0.5" />
              <span>3-Year Gold Warranty on all custom neon and commercial signs</span>
            </div>
            <div className="flex items-start gap-2">
              <Send className="h-4 w-4 text-pink-500 shrink-0 mt-0.5" />
              <span>Insured rapid express delivery with 1:1 CAD blueprints verification</span>
            </div>
          </div>

          {/* Address info hotline Column */}
          <div className="flex flex-col gap-3 text-xs leading-relaxed">
            <h4 className="text-xs font-semibold text-white tracking-widest uppercase font-mono mb-1">HQ DESIGN DEPARTMENT</h4>
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>450 Broadway Suite, SoHo, NY 10013, United States</span>
            </div>
            <div className="flex items-start gap-2 mt-1">
              <Phone className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <a href="tel:+18005553011" className="hover:text-white transition">+1-800-555-NEON (9am - 7pm EST)</a>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <a href="mailto:design@creative-neon.com" className="hover:text-white transition">design@creative-neon.com</a>
            </div>
          </div>

        </div>

        {/* Branding Credit watermark */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-550 select-none">
          <span>© {new Date().getFullYear()} CREATIVE NEON INC. DELAWARE REGISTERED.</span>
          <span className="flex items-center gap-1">
            Handcrafted with solid precision and pure <Heart className="h-3 w-3 text-pink-500 animate-pulse fill-current" />
          </span>
        </div>
      </footer>
    </div>
  );
}
