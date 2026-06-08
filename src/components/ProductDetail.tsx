import React, { useState } from 'react';
import { ArrowLeft, Star, ShoppingBag, ShieldCheck, Truck, RefreshCw, HelpCircle, Check, Info } from 'lucide-react';
import { Product } from '../types';
import TrustSignals from './TrustSignals';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductDetail({ product, onBack, onAddToCart }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [shippingOption, setShippingOption] = useState<'standard' | 'express'>('standard');

  const hasDiscount = product.salePrice !== undefined;
  const currentPrice = product.salePrice || product.basePrice;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="product-detail-layout">
      {/* Back to catalog trace link */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 transition mb-8 group"
        title="Go back to list"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back To Ready-Made Collection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left column: Showcase visual (6 cols) */}
        <div className="lg:col-span-6 relative" id="detail-image-stage">
          {hasDiscount && (
            <span className="absolute top-4 left-4 bg-pink-500 text-white font-mono font-black text-xs uppercase tracking-widest px-4 py-1.5 rounded-full z-10 shadow-lg animate-pulse">
              Promo Offer Active
            </span>
          )}
          <div className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden aspect-video relative flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Core guarantee banners */}
          <div className="grid grid-cols-3 gap-3.5 mt-6 text-center text-[10px] font-mono leading-relaxed" id="detail-trust-badges">
            <div className="bg-slate-50 border border-slate-200/50 p-3 rounded-2xl">
              <ShieldCheck className="h-4 w-4 text-indigo-600 mx-auto mb-1.5" />
              <h5 className="font-bold text-slate-800">CLASS-2 CERTIFIED</h5>
              <p className="text-slate-400">12V safety ratings</p>
            </div>
            <div className="bg-slate-50 border border-slate-200/50 p-3 rounded-2xl">
              <Truck className="h-4 w-4 text-indigo-600 mx-auto mb-1.5" />
              <h5 className="font-bold text-slate-800">FREE EXPRESS</h5>
              <p className="text-slate-400">On total orders over $150</p>
            </div>
            <div className="bg-slate-50 border border-slate-200/50 p-3 rounded-2xl">
              <RefreshCw className="h-4 w-4 text-indigo-600 mx-auto mb-1.5" />
              <h5 className="font-bold text-slate-800">3-YEAR GUARANTEE</h5>
              <p className="text-slate-400">Ironclad backing terms</p>
            </div>
          </div>
        </div>

        {/* Right column: detailed description configuration (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-6" id="detail-content-stage">
          <div>
            <span className="text-xs font-mono font-extrabold text-indigo-600 uppercase tracking-widest">
              {product.category.replace('-', ' ')}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              {product.name}
            </h1>

            {/* Stars rating panel */}
            <div className="flex items-center gap-2 mt-2 font-mono">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <span className="text-[11px] text-slate-500 font-bold">
                {product.rating} / 5.0 Rating based on verified owners ({product.reviewCount} customer reviews)
              </span>
            </div>
          </div>

          {/* Pricing parameters display */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4.5 sm:p-6" id="detail-price-box">
            <span className="text-[10.5px] uppercase font-bold text-slate-400 tracking-wider block font-mono">
              DIRECT STORE PRICING
            </span>
            <div className="flex items-baseline gap-3 mt-1.5">
              <span className="text-3xl font-black text-slate-900 tracking-tight font-mono">
                ${currentPrice} <span className="text-xs text-slate-400 font-sans font-medium">USD</span>
              </span>
              {hasDiscount && (
                <span className="text-sm text-slate-400 line-through font-mono font-medium">
                  ${product.basePrice}
                </span>
              )}
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-sans font-semibold">
              * Shipped with all wall plug configurations matching recipient destination (US, EU, UK, AU adapter packs checked automatically).
            </p>
          </div>

          {/* Description actual summary paragraph */}
          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono">
              Design Overview & Vibe
            </h3>
            <p className="text-xs text-slate-550 leading-relaxed mt-2">
              {product.description}
            </p>
          </div>

          {/* Physical specification checklists bullet items */}
          {product.details && product.details.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono mb-2.5">
                Technical Blueprint Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.details.map((detail, index) => (
                  <div key={index} className="flex items-start gap-2 text-xs text-slate-600 font-semibold leading-relaxed">
                    <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags cloud */}
          {product.tags && product.tags.length > 0 && (
            <div>
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-2">
                Style Classifications
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] bg-slate-100 text-slate-500 border border-slate-200/50 px-2.5 py-1 rounded-md uppercase font-mono font-black"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Secure Trust Signals Grid (Increased Conversion Psychology) */}
          <TrustSignals layout="grid" className="mt-1" />

          {/* Quantity custom controls + Action triggers */}
          <div className="pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Quantity selector (4 columns) */}
            <div className="sm:col-span-4 flex items-center justify-between border border-slate-200 rounded-xl bg-slate-50 p-2 text-center select-none font-mono">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-10 w-10 text-slate-500 hover:bg-slate-100 rounded-lg flex items-center justify-center text-sm font-black transition cursor-pointer"
                title="Negative count"
              >
                -
              </button>
              <div className="flex flex-col select-none">
                <span className="text-[10px] text-slate-400 uppercase leading-none font-semibold">QTY</span>
                <span className="text-sm font-black text-slate-800 leading-none mt-1">{quantity}</span>
              </div>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="h-10 w-10 text-slate-500 hover:bg-slate-100 rounded-lg flex items-center justify-center text-sm font-black transition cursor-pointer"
                title="Positive count"
              >
                +
              </button>
            </div>

            {/* Checkout push trigger (8 columns) */}
            <button
              onClick={handleAddToCart}
              className={`sm:col-span-8 w-full p-4.5 rounded-xl inline-flex items-center justify-center gap-2 font-mono text-xs font-extrabold tracking-wide text-white transition hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                added ? 'bg-emerald-600 shadow-md' : 'bg-indigo-600 hover:bg-indigo-700 shadow-md'
              }`}
              id="add-ready-made-detail-btn"
            >
              {added ? (
                <>
                  <Check className="h-4.5 w-4.5" />
                  Successfully Added (Total: {quantity})!
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4.5 w-4.5" />
                  Add To Shopping Cart - ${(currentPrice * quantity).toFixed(0)}
                </>
              )}
            </button>
          </div>

          {/* Cold touch safety and returns indicator banner */}
          <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-200/50 p-4 rounded-2xl text-[10px] text-slate-400 mt-2 font-semibold select-none leading-relaxed">
            <Info className="h-4 w-4 text-slate-400 shrink-0" />
            <span>
              <strong>Zero Noise, Cold-To-Touch Guarantee:</strong> Handcrafted using eco-friendly low-voltage silicon neon strip tubing. No lead, mercury, or shatterable glass. Safe for children's bedrooms.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
