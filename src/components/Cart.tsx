import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShieldCheck, Tag, Info, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent?: number; amount?: number } | null>(null);
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  // Calculators
  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.product ? (item.product.salePrice || item.product.basePrice) : (item.customConfig ? item.customConfig.price : 0);
    return acc + (itemPrice * item.quantity);
  }, 0);

  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoCode.trim().toUpperCase();
    
    if (code === 'NEON15') {
      setAppliedDiscount({ code: 'NEON15', amount: 15 });
      setPromoCode('');
    } else if (code === 'GLOW10') {
      setAppliedDiscount({ code: 'GLOW10', percent: 10 });
      setPromoCode('');
    } else {
      setPromoError('Invalid coupon code. Try NEON15 or GLOW10!');
    }
  };

  const discountValue = appliedDiscount 
    ? (appliedDiscount.amount ? appliedDiscount.amount : (subtotal * (appliedDiscount.percent || 0)) / 100)
    : 0;

  const shippingValue = subtotal > 150 ? 0 : 19.99;
  const total = Math.max(0, subtotal - discountValue + shippingValue);

  // Free shipping threshold target offset
  const freeShippingThreshold = 150;
  const freeShippingLeft = freeShippingThreshold - subtotal;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="sliding-cart-drawer">
      {/* Dark overlay backdrop click closer */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition" 
        onClick={onClose}
        id="cart-overlay-backdrop"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full overflow-hidden border-l border-slate-100" id="cart-drawer-sheet">
          
          {/* Drawer Header close trigger */}
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-800 tracking-tight font-mono flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-indigo-600" />
              SHOPPING CART ({cartItems.length} ITEMS)
            </h3>
            <button
              onClick={onClose}
              className="p-2 -mr-2 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-700 rounded-full transition"
              title="Close cart"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Core scrollable item elements */}
          <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-5">
            
            {/* Free Shipping Alert ticker indicator */}
            {cartItems.length > 0 && (
              <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4" id="shipping-tracker-bar">
                {freeShippingLeft > 0 ? (
                  <div>
                    <h5 className="text-[11px] font-bold text-slate-700 flex items-center justify-between">
                      <span>Express Shipping Progress</span>
                      <span className="font-mono font-extrabold text-indigo-600">${freeShippingLeft.toFixed(0)} Away</span>
                    </h5>
                    {/* Visual meter bar indicator */}
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-2">
                      <div className="h-full bg-gradient-to-r from-pink-500 to-indigo-600 rounded-full" style={{ width: `${(subtotal / freeShippingThreshold) * 100}%` }} />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1.5 leading-snug">Add ${freeShippingLeft.toFixed(0)} more to skip $19.99 premium shipping!</p>
                  </div>
                ) : (
                  <div className="flex items-start gap-2 text-xs text-emerald-600 font-bold">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1.5 shrink-0 animate-ping"></span>
                    <div>
                      <h5>You've Qualified for Free Express Shipping!</h5>
                      <p className="text-[10px] text-slate-400 font-normal mt-0.5 leading-snug">Your custom order will be routed with maximum express priority.</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {cartItems.length > 0 ? (
              <div className="divide-y divide-slate-100 flex flex-col">
                {cartItems.map((item) => {
                  const isPreset = !!item.product;
                  const title = isPreset ? item.product?.name : item.customConfig?.text;
                  const price = isPreset ? (item.product?.salePrice || item.product?.basePrice || 0) : (item.customConfig?.price || 0);
                  const image = isPreset 
                    ? item.product?.image 
                    : 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=120';

                  return (
                    <div key={item.id} className="py-4.5 flex gap-4 first:pt-2 font-sans" id={`cart-item-${item.id}`}>
                      {/* Avatar preview */}
                      <img src={image} alt={title} className="w-20 h-20 object-cover rounded-xl border border-slate-100 shrink-0 bg-slate-50" referrerPolicy="no-referrer" />
                      
                      {/* Specification breakdowns */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-xs font-extrabold text-slate-800 line-clamp-1 leading-snug">{title}</h4>
                          <span className="text-xs font-mono font-extrabold text-slate-900 shrink-0">${price}</span>
                        </div>

                        {/* Custom configured list tags */}
                        {item.customConfig && (
                          <div className="flex flex-wrap gap-1 mt-1.5" id={`cart-item-custom-tags-${item.id}`}>
                            <span className="text-[8.5px] bg-pink-50 border border-pink-100/50 text-pink-700 px-1.5 py-0.5 rounded-md font-mono uppercase font-black tracking-wider leading-none">Custom Neon Text</span>
                            <span className="text-[8.5px] bg-slate-50 text-slate-500 border border-slate-100 px-1.5 py-0.5 rounded-md font-sans leading-none">{item.customConfig.font} Font</span>
                            <span className="text-[8.5px] bg-slate-50 text-slate-500 border border-slate-100 px-1.5 py-0.5 rounded-md font-sans leading-none">{item.customConfig.color}</span>
                            <span className="text-[8.5px] bg-slate-50 text-slate-500 border border-slate-100 px-1.5 py-0.5 rounded-md font-sans leading-none">{item.customConfig.sizeCode} Sizing</span>
                            {item.customConfig.backingType.includes('Box') && <span className="text-[8.5px] bg-indigo-50 border border-indigo-100/50 text-indigo-600 px-1.5 py-0.5 rounded-md font-mono leading-none">Enclosed Acrylic Drawer</span>}
                            {item.customConfig.placement === 'Outdoor' && <span className="text-[8.5px] bg-emerald-50 border border-emerald-100/50 text-emerald-600 px-1.5 py-0.5 rounded-md font-mono leading-none">Waterproof</span>}
                          </div>
                        )}

                        {item.product && (
                          <div className="flex gap-1 mt-1.5">
                            <span className="text-[8.5px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md font-mono uppercase tracking-wider leading-none">Pre-Designed Standard</span>
                            <span className="text-[8.5px] bg-slate-50 border border-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md leading-none capitalize">{item.product.category.replace('-', ' ')}</span>
                          </div>
                        )}

                        {/* Row quantity control or delete row button */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50 font-mono">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="px-2.5 py-1 text-slate-500 hover:bg-slate-100 transition text-xs font-bold"
                              title="Decrease quantity"
                            >
                              -
                            </button>
                            <span className="px-2.5 py-1 text-xs font-bold text-slate-800">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="px-2.5 py-1 text-slate-500 hover:bg-slate-100 transition text-xs font-bold"
                              title="Increase quantity"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-slate-50 transition"
                            title="Remove row item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center select-none" id="cart-item-empty-panel">
                <div className="bg-slate-50 h-14 w-14 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="h-6 w-6 text-slate-300" />
                </div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono">Your Cart is Empty</h4>
                <p className="text-xs text-slate-400 mt-2 max-w-[240px] leading-relaxed">Customize your dynamic neon sign wording or grab preset items to launch glows!</p>
              </div>
            )}
          </div>

          {/* Coupon / Voucher panel */}
          {cartItems.length > 0 && (
            <div className="px-6 py-4.5 bg-slate-50 border-t border-slate-100 text-xs font-sans">
              <label className="font-bold text-slate-700 block mb-2 font-mono uppercase tracking-wider text-[10px]">Apply Exclusive Discount Coupon</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Try 'NEON15' or 'GLOW10'..."
                  className="flex-1 bg-white border border-slate-200 px-3.5 py-2.5 rounded-xl uppercase font-bold text-slate-800 placeholder-slate-400 select-none outline-none focus:border-indigo-600"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  id="cart-promo-input"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 rounded-xl text-xs transition uppercase font-mono"
                  id="apply-promo-btn"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[10px] text-red-500 font-medium font-mono mt-1.5">{promoError}</p>}
              {appliedDiscount && (
                <div className="mt-2 text-[10px] text-emerald-600 font-bold font-mono flex items-center justify-between">
                  <span>Voucher Code active: {appliedDiscount.code}</span>
                  <button 
                    onClick={() => setAppliedDiscount(null)} 
                    className="text-red-500 font-black hover:underline"
                  >
                    Clear [x]
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Cart Pricing total list checkout links */}
          {cartItems.length > 0 && (
            <div className="px-6 py-6 border-t border-slate-100 bg-white font-mono" id="cart-drawer-footer">
              <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 text-xs font-medium text-slate-500">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-bold text-slate-800">${subtotal.toFixed(0)}</span>
                </div>
                {appliedDiscount && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount code coupon ({appliedDiscount.code})</span>
                    <span>-${discountValue.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Express Shipping</span>
                  <span>{shippingValue === 0 ? 'FREE' : `$${shippingValue}`}</span>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 select-none">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-widest block font-mono">ESTIMATED TOTAL:</span>
                <span className="text-2xl font-black text-slate-900 tracking-tight leading-none">${total.toFixed(0)} <span className="text-[10px] text-slate-400 font-medium font-sans">USD</span></span>
              </div>

              {/* Secure Checkout trigger */}
              <button
                onClick={onCheckout}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold p-4.5 rounded-xl text-xs inline-flex items-center justify-center gap-1.5 shadow-md active:translate-y-0 hover:-translate-y-0.5 transition uppercase font-mono tracking-wide cursor-pointer"
                id="cart-checkout-funnel-btn"
              >
                <ShieldCheck className="h-4.5 w-4.5 text-white" />
                Proceed To Secure Checkout
              </button>

              <div className="flex items-center justify-center gap-2 text-[9px] text-slate-400 font-sans mt-3 font-semibold select-none">
                <Info className="h-3.5 w-3.5" />
                Shatterproof cold-to-touch warranty standards protected.
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
