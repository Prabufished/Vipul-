import React, { useState } from 'react';
import { Star, ShoppingBag, Eye, SlidersHorizontal, ArrowUpDown, Tag, Info, ShieldCheck, HelpCircle } from 'lucide-react';
import { Product } from '../types';
import { PRESET_PRODUCTS } from '../data/products';

interface ProductCatalogProps {
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export default function ProductCatalog({ onAddToCart, onSelectProduct }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'neon-sign' | 'lightbox' | 'channel-letters'>('all');
  const [sortingOption, setSortingOption] = useState<'bestseller' | 'low-high' | 'high-low'>('bestseller');
  const [searchQuery, setSearchQuery] = useState('');

  // Sorter logic
  const filteredProducts = PRESET_PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    const priceA = a.salePrice || a.basePrice;
    const priceB = b.salePrice || b.basePrice;

    if (sortingOption === 'low-high') return priceA - priceB;
    if (sortingOption === 'high-low') return priceB - priceA;
    // Bestseller matches highest rating and review counts
    return b.rating * b.reviewCount - a.rating * a.reviewCount;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="product-catalog-root">
      
      {/* Catalog introduction heading */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4" id="catalog-header-pane">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest font-mono">READY-MADE CORE COLLECTION</span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">Pre-Designed Bestseller Showcase</h1>
          <p className="text-xs text-slate-400 mt-2 max-w-xl">
            Choose from client-favorite neon patterns, dual-sided kitchen signs, and gaming set configurations. Shipped ready for rapid wall mounting in under 5 business days.
          </p>
        </div>

        {/* Integrated Quick-select tabs */}
        <div className="flex flex-wrap gap-2 text-xs font-semibold" id="catalog-pill-filters">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4.5 py-2.5 rounded-full border transition cursor-pointer ${activeCategory === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            title="Browse all products"
          >
            All Products
          </button>
          <button
            onClick={() => setActiveCategory('neon-sign')}
            className={`px-4.5 py-2.5 rounded-full border transition cursor-pointer ${activeCategory === 'neon-sign' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            title="Sort by Neon displays"
          >
            🔥 LED Neon Signs
          </button>
          <button
            onClick={() => setActiveCategory('lightbox')}
            className={`px-4.5 py-2.5 rounded-full border transition cursor-pointer ${activeCategory === 'lightbox' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            title="Sort by Lightbox displays"
          >
            Lightboxes
          </button>
          <button
            onClick={() => setActiveCategory('channel-letters')}
            className={`px-4.5 py-2.5 rounded-full border transition cursor-pointer ${activeCategory === 'channel-letters' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            title="Sort by Channel Letter kits"
          >
            Commercial Kits
          </button>
        </div>
      </div>

      {/* Catalog Search, Sort Tools Controls Bar */}
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4.5 mb-8 flex flex-col md:flex-row items-center justify-between gap-4" id="catalog-controls-toolbar">
        {/* Search within page */}
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            className="w-full text-xs font-medium text-slate-700 bg-white border border-slate-200 pl-4 pr-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Filter words e.g. Vintage, Palm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="catalog-internal-search"
          />
        </div>

        {/* Sorting controls dropdown */}
        <div className="flex items-center gap-2 text-xs w-full md:w-auto justify-end" id="catalog-sorting-tools">
          <span className="text-slate-400 font-medium">Sort By:</span>
          <select
            value={sortingOption}
            onChange={(e) => setSortingOption(e.target.value as any)}
            className="bg-white border border-slate-200 p-2.5 rounded-xl font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="bestseller font-bold">⭐ Popular Bestsellers</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Result Grid Blocks */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="catalog-products-cards-grid">
          {filteredProducts.map((p) => {
            const hasDiscount = p.salePrice !== undefined;
            return (
              <div
                key={p.id}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
              >
                {/* Sale label floating badge */}
                {hasDiscount && (
                  <span className="absolute top-4 left-4 bg-pink-500 text-white font-mono font-black text-[10px] uppercase tracking-widest px-3 py-1 rounded-full z-10 shadow-md">
                    20% OFF
                  </span>
                )}

                {/* Product static asset */}
                <div onClick={() => onSelectProduct(p)} className="relative overflow-hidden aspect-video bg-slate-50 cursor-pointer" id={`card-image-click-${p.id}`}>
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle overlays action */}
                  <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center gap-3">
                    <button className="bg-white p-3 rounded-full text-slate-800 shadow-lg hover:bg-slate-50 transition" title="Quick view">
                      <Eye className="h-4.5 w-4.5" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(p);
                      }}
                      className="bg-indigo-600 p-3 rounded-full text-white shadow-lg hover:bg-indigo-700 transition" 
                      title="Quick purchase"
                    >
                      <ShoppingBag className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </div>

                {/* Technical textual spec */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-indigo-600 font-mono font-bold uppercase tracking-widest block mb-1">
                      {p.category.replace('-', ' ')}
                    </span>
                    <h3 onClick={() => onSelectProduct(p)} className="text-xs sm:text-sm font-extrabold text-slate-800 hover:text-indigo-600 tracking-tight leading-snug cursor-pointer line-clamp-1 transition">
                      {p.name}
                    </h3>
                    
                    {/* Stars ratings layout */}
                    <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-500 font-semibold font-mono">
                        {p.rating} / 5.0 ({p.reviewCount} customer reviews)
                      </span>
                    </div>

                    <p className="text-[11px] leading-relaxed text-slate-500 mt-3 line-clamp-2">
                      {p.description}
                    </p>
                  </div>

                  {/* Pricing footer & explicit click buttons */}
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-50">
                    <div className="font-mono">
                      {hasDiscount ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-black text-slate-900">${p.salePrice}</span>
                          <span className="text-[11px] text-slate-400 line-through">${p.basePrice}</span>
                        </div>
                      ) : (
                        <span className="text-sm font-black text-slate-900">${p.basePrice}</span>
                      )}
                      <span className="text-[9px] text-slate-400 block font-normal mt-0.5">VAT Excluded</span>
                    </div>

                    <button
                      onClick={() => onSelectProduct(p)}
                      className="bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold px-4.5 py-2.5 rounded-xl text-xs transition inline-flex items-center gap-1.5"
                    >
                      View Specs
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-16 border border-dashed border-slate-200 rounded-3xl text-center" id="catalog-no-results">
          <Info className="h-10 w-10 text-slate-300 mx-auto mb-4" />
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest font-mono">No Matching Signs Found</h3>
          <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">Please loosen search terms or select another collection tab.</p>
        </div>
      )}

    </div>
  );
}
