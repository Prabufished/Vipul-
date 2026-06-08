import React, { useState } from 'react';
import { ShieldCheck, Truck, Lock, CreditCard, CheckCircle2, Ticket, ChevronRight, HelpCircle } from 'lucide-react';
import { CartItem } from '../types';
import TrustSignals from './TrustSignals';

interface CheckoutProps {
  cartItems: CartItem[];
  onClearCart: () => void;
  onGoHome: () => void;
}

export default function Checkout({ cartItems, onClearCart, onGoHome }: CheckoutProps) {
  // Funnel steps
  const [complete, setComplete] = useState(false);
  const [processing, setProcessing] = useState(false);

  // Form Fields
  const [shippingName, setShippingName] = useState('');
  const [shippingEmail, setShippingEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingZip, setShippingZip] = useState('');
  const [shippingCountry, setShippingCountry] = useState('United States');

  // Credit Card fields
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Random generation variables for invoice completion
  const [invoiceNumber, setInvoiceNumber] = useState('');

  // Sorter helpers
  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.product ? (item.product.salePrice || item.product.basePrice) : (item.customConfig ? item.customConfig.price : 0);
    return acc + (itemPrice * item.quantity);
  }, 0);

  const shippingValue = subtotal > 150 ? 0 : 19.99;
  const total = subtotal + shippingValue;

  const handleCardFormatter = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formatted = '';
    for (let i = 0; i < rawValue.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += rawValue[i];
    }
    setCardNumber(formatted.slice(0, 19));
  };

  const handleExpiryFormatter = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/gi, '');
    let formatted = rawValue;
    if (rawValue.length > 2) {
      formatted = `${rawValue.slice(0, 2)}/${rawValue.slice(2, 4)}`;
    }
    setCardExpiry(formatted.slice(0, 5));
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();

    // Check parameters standard validation
    if (!shippingName || !shippingEmail || !shippingAddress || !shippingCity || !shippingZip) {
      alert('Please fill out all required shipping destination fields.');
      return;
    }
    if (!cardName || cardNumber.replace(/\s/g, '').length < 16 || !cardExpiry || cardCvv.length < 3) {
      alert('Please fill out complete valid debit status card credentials.');
      return;
    }

    setProcessing(true);

    // Simulate merchant processing checks
    setTimeout(() => {
      setProcessing(false);
      setInvoiceNumber(`ORDER-${Math.floor(100000 + Math.random() * 900000)}`);
      setComplete(true);
    }, 2800);
  };

  const handleCompleteClose = () => {
    onClearCart();
    onGoHome();
  };

  // Receipt visual frame
  if (complete) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center" id="invoice-complete-receipt">
        <div className="bg-emerald-50 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-10 w-10 text-emerald-600 animate-pulse" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Order is Finalized!</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          Payment authorized successfully tokenized. A duplicate electronic receipt has been dispatched to <strong>{shippingEmail}</strong>.
        </p>

        {/* Invoice detailed summary block */}
        <div className="bg-slate-50 border border-slate-100/80 rounded-2xl p-6 sm:p-8 mt-10 text-left font-sans">
          <div className="flex justify-between items-center border-b border-slate-200 pb-4 font-mono text-xs">
            <div>
              <span className="text-slate-400 block font-bold uppercase text-[9px]">INVOICE STATUS ID</span>
              <span className="font-extrabold text-slate-800">{invoiceNumber}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 block font-bold uppercase text-[9px]">PURCHASE DATE</span>
              <span className="font-extrabold text-slate-800">{new Date().toISOString().split('T')[0]}</span>
            </div>
          </div>

          <div className="py-6 flex flex-col gap-3 border-b border-slate-200" id="receipt-ordered-items">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-1">Purchased Signs Specs</h4>
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-start text-xs font-medium">
                <div>
                  <span className="font-bold text-slate-800">{item.product ? item.product.name : item.customConfig?.text}</span>
                  <span className="text-[10px] text-slate-400 font-mono block">QUANTITY CORRIDOR × {item.quantity}</span>
                </div>
                <span className="font-bold text-slate-800">
                  ${((item.product ? (item.product.salePrice || item.product.basePrice) : (item.customConfig?.price || 0)) * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="py-4.5 flex flex-col gap-2 font-mono text-xs font-medium text-slate-500 border-b border-slate-200">
            <div className="flex justify-between">
              <span>Cart Subtotal</span>
              <span className="font-bold text-slate-800">${subtotal.toFixed(0)}</span>
            </div>
            <div className="flex justify-between">
              <span>Express Insured DHL Shipping</span>
              <span>{shippingValue === 0 ? 'FREE' : `$${shippingValue}`}</span>
            </div>
          </div>

          <div className="pt-4 flex justify-between items-center font-mono select-none">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-widest block">GRAND TOTAL TRANSACTION:</span>
            <span className="text-xl font-bold text-slate-900">${total.toFixed(0)} USD</span>
          </div>
        </div>

        {/* Progress disclaimer bar */}
        <div className="mt-8 text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
          <h4>What's Next?</h4>
          <p className="mt-1">Our CAD rendering office will Whatsapp you layout sizing blueprint scales within 2-4 hours. Your sign will immediately enter fabrication.</p>
        </div>

        <button
          onClick={handleCompleteClose}
          className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4 rounded-xl transition"
        >
          Reset Store & Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="checkout-root">
      
      {/* Title block */}
      <div className="mb-10 text-center" id="checkout-header">
        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest font-mono">ENCRYPTED SSL MERCHANDISE PAYOUT</span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">Complete Your Custom Sign Order</h1>
        <p className="text-xs text-slate-400 mt-2">Verified secure checkout channel powered by standard Stripe protocol.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Input Fields section (8 columns) */}
        <div className="lg:col-span-8 bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col gap-8" id="checkout-form-cards">
          <form onSubmit={handlePay} className="flex flex-col gap-8 text-xs font-sans">
            
            {/* Step 1: Destination shipping Address */}
            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-2 mb-4">
                <Truck className="h-4 w-4 text-indigo-600" />
                1. Shipping Destination & Handover
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-2">Recipient Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Johnathan Smith"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    value={shippingName}
                    onChange={(e) => setShippingName(e.target.value)}
                    id="shipping-input-name"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-2">Electronic Email <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    required
                    placeholder="john@yourdomain.com"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                    value={shippingEmail}
                    onChange={(e) => setShippingEmail(e.target.value)}
                    id="shipping-input-email"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="text-xs font-bold text-slate-600 block mb-2">Street Address <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="Street and house number, suite..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  id="shipping-input-address"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-2">City <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="New York"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    id="shipping-input-city"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-2">Zip Postal Code <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    placeholder="10001"
                    value={shippingZip}
                    onChange={(e) => setShippingZip(e.target.value)}
                    id="shipping-input-zip"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-2">Country Jurisdiction</label>
                  <select
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    value={shippingCountry}
                    onChange={(e) => setShippingCountry(e.target.value)}
                    id="shipping-input-country"
                  >
                    <option value="United States">United States (US)</option>
                    <option value="Canada">Canada (CA)</option>
                    <option value="United Kingdom">United Kingdom (UK)</option>
                    <option value="Australia">Australia (AU)</option>
                    <option value="Europe Union">Europe Union (EU)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Encrypted Card entries */}
            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center justify-between mb-4">
                <span className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-indigo-600" />
                  2. High Secure Payment Credentials
                </span>
                <span className="text-[10px] text-slate-400 bg-slate-100 border border-slate-200/50 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Lock className="h-3 w-3 text-emerald-600" />
                  Enforce SSL AES-256
                </span>
              </h3>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-2">Cardholder Full Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Johnathan S Smith"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  id="payment-card-name"
                />
              </div>

              <div className="mt-4">
                <label className="text-xs font-bold text-slate-600 block mb-2">Credit Card Number <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="4111 2222 3333 4444"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  value={cardNumber}
                  onChange={handleCardFormatter}
                  id="payment-card-number"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-2">Expiration Date <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-center"
                    value={cardExpiry}
                    onChange={handleExpiryFormatter}
                    id="payment-card-expiry"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-2">Security CVV Code <span className="text-red-500">*</span></label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    placeholder="*** (3 digits)"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-center"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                    id="payment-card-cvv"
                  />
                </div>
              </div>
            </div>

            {/* PAY NOW TRIGGER BUTTON */}
            <div className="border-t border-slate-100 pt-6">
              <button
                type="submit"
                disabled={processing}
                className={`w-full text-white font-extrabold p-5 rounded-2xl flex items-center justify-center gap-2 shadow-lg hover:-translate-y-0.5 transition uppercase font-mono tracking-widest select-none ${
                  processing ? 'bg-indigo-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer'
                }`}
                id="checkout-pay-trigger"
              >
                {processing ? (
                  <span className="flex items-center gap-2 leading-none">
                    <span className="h-4 w-4 border-2 border-t-transparent border-white rounded-full animate-spin"></span>
                    Encrypting payment tokens...
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 leading-none">
                    <ShieldCheck className="h-5 w-5" />
                    Authorize Secure Payment - ${total.toFixed(0)}.00 USD
                  </span>
                )}
              </button>
            </div>

          </form>
        </div>

        {/* Right order list column (4 columns) */}
        <div className="lg:col-span-4 bg-slate-50 border border-slate-100 p-6 rounded-3xl font-mono text-xs text-slate-500" id="checkout-order-summary-sidebar">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono mb-4">Summary Outline</h3>
          
          <div className="flex flex-col gap-4 border-b border-dashed border-slate-200 pb-4 max-h-[290px] overflow-y-auto">
            {cartItems.map((item) => {
              const isPreset = !!item.product;
              const title = isPreset ? item.product?.name : item.customConfig?.text;
              const price = isPreset ? (item.product?.salePrice || item.product?.basePrice || 0) : (item.customConfig?.price || 0);

              return (
                <div key={item.id} className="flex justify-between items-start gap-2 text-[11px] leading-relaxed">
                  <div>
                    <span className="font-extrabold text-slate-800 tracking-tight line-clamp-1 block">{title}</span>
                    <span className="text-[9px] text-slate-400 block font-normal capitalize mt-0.5">Quantity: {item.quantity} × Unit: ${price}</span>
                  </div>
                  <span className="font-bold text-slate-900 shrink-0">${price * item.quantity}</span>
                </div>
              );
            })}
          </div>

          <div className="py-4 flex flex-col gap-2.5 border-b border-dashed border-slate-200 font-mono text-[11px] leading-none">
            <div className="flex justify-between">
              <span>Cart Subtotal</span>
              <span className="font-bold text-slate-800">${subtotal.toFixed(0)}</span>
            </div>
            <div className="flex justify-between">
              <span>DHT Insured Air Delivery</span>
              <span>{shippingValue === 0 ? 'FREE' : `$${shippingValue}`}</span>
            </div>
          </div>

          <div className="pt-4 flex justify-between items-center text-slate-800 font-extrabold">
            <span className="text-xs uppercase tracking-widest font-mono">GRAND TOTAL:</span>
            <span className="text-lg text-slate-900">${total.toFixed(0)} USD</span>
          </div>

          {/* Secure E-commerce Trust Signals (Increased Conversion Psychology) */}
          <TrustSignals layout="stack" className="mt-6" />

          {/* Secure lock seals */}
          <div className="bg-white border border-slate-200/50 rounded-xl p-4 mt-4 leading-relaxed text-[10px] text-slate-400 font-sans font-semibold">
            <div className="flex gap-2 items-start">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
              <span>
                <strong>PCI-DSS Compliant:</strong> Your direct card details bypass our server databases entirely, tokenized directly into vault networks. Safely fully protected.
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
