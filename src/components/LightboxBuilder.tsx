import React, { useState } from 'react';
import { HelpCircle, Star, ShoppingBag, UploadCloud, Eye, Sun, Moon, Lightbulb, Check, ShieldCheck, HelpCircle as Info } from 'lucide-react';
import { CustomSign } from '../types';

interface LightboxBuilderProps {
  onAddToCart: (customSign: CustomSign) => void;
}

export default function LightboxBuilder({ onAddToCart }: LightboxBuilderProps) {
  // Core Wording and Shape
  const [text, setText] = useState('OPEN BEER BAR');
  const [shape, setShape] = useState<'Circular' | 'Square' | 'Rectangular'>('Circular');
  const [size, setSize] = useState('18 Inches / 45cm');
  const [font, setFont] = useState<'Inter' | 'Space' | 'Serif' | 'Mono'>('Space');
  
  // Logo & Icon Graphic Preset state
  const [graphicPreset, setGraphicPreset] = useState<'none' | 'coffee' | 'beer' | 'barber' | 'boutique' | 'burger' | 'cyber'>('beer');

  const graphicOptions = [
    { id: 'none', label: '🔤 Clean Text Only', defaultText: 'YOUR BRAND' },
    { id: 'coffee', label: '☕ Café & Coffee', defaultText: 'COFFEE BEAN CO.' },
    { id: 'beer', label: '🍺 Craft Beer', defaultText: 'OPEN BEER BAR' },
    { id: 'barber', label: '✂️ Barber Shop', defaultText: 'GENTLE BARBER' },
    { id: 'boutique', label: '🛍️ Luxe Boutique', defaultText: 'ROSE boutique' },
    { id: 'burger', label: '🍔 Burger Joint', defaultText: 'RETRO DINER' },
    { id: 'cyber', label: '⚡ Cyber Spark', defaultText: 'CYBER LAB' }
  ] as const;

  const handleSelectPreset = (presetId: 'none' | 'coffee' | 'beer' | 'barber' | 'boutique' | 'burger' | 'cyber') => {
    setGraphicPreset(presetId);
    const matchedOption = graphicOptions.find(o => o.id === presetId);
    if (matchedOption) {
      // If user is customized already or standard, change text only if it meets placeholder defaults to help them visualize
      const isDefaultTextOfAny = graphicOptions.some(o => o.defaultText === text);
      if (text === 'OPEN BEER BAR' || isDefaultTextOfAny || text.trim() === 'LIGHTBOX SIGN' || text.trim() === '') {
        setText(matchedOption.defaultText);
      }
    }
  };

  const renderPresetGraphic = (presetId: string, activeColorHex: string) => {
    const strokeColor = isLedOn ? activeColorHex : '#475569';
    const filterStyle = isLedOn 
      ? `drop-shadow(0 0 6px ${activeColorHex}) drop-shadow(0 0 14px ${activeColorHex}60)` 
      : 'none';
    const opacityStyle = isLedOn ? 1.0 : 0.45;

    switch (presetId) {
      case 'coffee':
        return (
          <svg className="w-11 h-11 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, opacity: opacityStyle }}>
            <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8z" />
            <path d="M6 2v2M10 2v2M14 2v2" strokeWidth="1.2" />
            <path d="M7 12h3" strokeWidth="1.2" />
          </svg>
        );
      case 'beer':
        return (
          <svg className="w-11 h-11 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, opacity: opacityStyle }}>
            <path d="M17 11h1a3 3 0 0 1 0 6h-1" />
            <path d="M5 6h12a1 1 0 0 1 1 1v12a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V7a1 1 0 0 1-1-1z" />
            <path d="M5 6a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3" />
            <path d="M9 11v5" strokeWidth="1.2" strokeDasharray="2 2" />
            <path d="M13 11v5" strokeWidth="1.2" strokeDasharray="2 2" />
          </svg>
        );
      case 'barber':
        return (
          <svg className="w-10 h-10 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, opacity: opacityStyle }}>
            <rect x="6" y="3" width="12" height="18" rx="2" strokeWidth="1.5" />
            <path d="m6 8 12 4M6 13l12 4M10 3v18M14 3v18" strokeWidth="1.2" />
            <ellipse cx="12" cy="1.5" rx="3" ry="1.5" fill={strokeColor} stroke="none" />
            <ellipse cx="12" cy="22.5" rx="3" ry="1.5" fill={strokeColor} stroke="none" />
          </svg>
        );
      case 'boutique':
        return (
          <svg className="w-11 h-11 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, opacity: opacityStyle }}>
            <path d="M12 2a3 3 0 0 0-3 3 3 3 0 0 0 2.5 2.94v1.54L4 16.5A1.5 1.5 0 0 0 5.5 19h13a1.5 1.5 0 0 0 1.5-2.5l-7.5-7.02V7.94A3 3 0 0 0 12 2z" />
          </svg>
        );
      case 'burger':
        return (
          <svg className="w-11 h-11 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, opacity: opacityStyle }}>
            <path d="M2 11h20M2 14h20M6 14c1.5 0 3-1.5 3-1.5s1.5 1.5 3 1.5 3-1.5 3-1.5 1.5 1.5 3 1.5" strokeWidth="1.2" />
            <path d="M3 11a9 9 0 0 1 18 0" />
            <path d="M21 14a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3" />
          </svg>
        );
      case 'cyber':
        return (
          <svg className="w-11 h-11 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, opacity: opacityStyle }}>
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            <circle cx="12" cy="12" r="10" strokeDasharray="3 3" strokeWidth="1.2" />
          </svg>
        );
      case 'none':
      default:
        return null;
    }
  };

  // Custom Signage Specs
  const [faceStyle, setFaceStyle] = useState<'full-face' | 'stencil-cutout'>('full-face');
  const [bracketStyle, setBracketStyle] = useState<'modern-slim' | 'classic-scroll' | 'industrial-strut'>('modern-slim');
  const [ledColor, setLedColor] = useState<'daylight' | 'warm-amber' | 'neon-pink' | 'turquoise'>('daylight');
  
  // Interactive Environment controls
  const [wallBackground, setWallBackground] = useState<'concrete' | 'brick' | 'charcoal-wood' | 'studio'>('concrete');
  const [isLedOn, setIsLedOn] = useState(true);
  const [isNight, setIsNight] = useState(true);

  // Attachment elements
  const [mockFile, setMockFile] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [showAlert, setShowAlert] = useState(false);

  // Constants
  const sizeOptions = [
    { label: '12 Inches / 30cm', price: 119 },
    { label: '15 Inches / 38cm', price: 139 },
    { label: '18 Inches / 45cm', price: 159 },
    { label: '24 Inches / 60cm', price: 199 },
    { label: '30 Inches / 75cm', price: 249 }
  ];

  const backgroundThemes = {
    concrete: {
      name: 'Industrial Concrete',
      url: 'https://images.unsplash.com/photo-1531685222403-f928502d2b30?auto=format&fit=crop&q=80&w=800',
    },
    brick: {
      name: 'Vintage Red Brick',
      url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800',
    },
    'charcoal-wood': {
      name: 'Charcoal Slatted Panels',
      url: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&q=80&w=800',
    },
    studio: {
      name: 'Soft Off-White Stucco',
      url: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800',
    }
  };

  const colorGlowMap = {
    daylight: {
      name: 'Daylight White (6500K)',
      hex: '#ffffff',
      glowColor: 'rgba(255, 255, 255, 0.9)',
      glowIntensity: '0 0 50px rgba(255, 255, 255, 0.8), inset 0 0 20px rgba(255, 255, 255, 0.4)',
      textClass: 'text-slate-900',
      priceAddition: 0,
    },
    'warm-amber': {
      name: 'Cozy Cafe Amber (3000K)',
      hex: '#ffb74d',
      glowColor: 'rgba(255, 183, 77, 0.95)',
      glowIntensity: '0 0 50px rgba(255, 183, 77, 0.8), inset 0 0 20px rgba(255, 183, 77, 0.4)',
      textClass: 'text-amber-500',
      priceAddition: 15,
    },
    'neon-pink': {
      name: 'Cyberpunk Hot Pink',
      hex: '#ff4081',
      glowColor: 'rgba(255, 64, 129, 0.95)',
      glowIntensity: '0 0 50px rgba(255, 64, 129, 0.85), inset 0 0 20px rgba(255, 64, 129, 0.4)',
      textClass: 'text-pink-500',
      priceAddition: 15,
    },
    turquoise: {
      name: 'Oasis Teal-Turquoise',
      hex: '#1de9b6',
      glowColor: 'rgba(29, 233, 182, 0.95)',
      glowIntensity: '0 0 50px rgba(29, 233, 182, 0.85), inset 0 0 20px rgba(29, 233, 182, 0.4)',
      textClass: 'text-teal-400',
      priceAddition: 15,
    }
  };

  const fontFamilies = {
    Space: 'font-sans font-extrabold tracking-tight',
    Inter: 'font-sans font-semibold tracking-wide',
    Serif: 'font-serif font-black italic tracking-normal',
    Mono: 'font-mono font-bold tracking-widest'
  };

  // Pricing formula
  const basePriceValue = sizeOptions.find(o => o.label === size)?.price || 159;
  const stencilPremium = faceStyle === 'stencil-cutout' ? 40 : 0;
  const bracketPremium = bracketStyle === 'classic-scroll' ? 25 : bracketStyle === 'industrial-strut' ? 15 : 0;
  const ledPremium = colorGlowMap[ledColor].priceAddition;
  const totalPrice = basePriceValue + stencilPremium + bracketPremium + ledPremium;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMockFile(file.name);
    }
  };

  const handleAddToCart = () => {
    const customObj: CustomSign = {
      type: 'lightbox',
      text: text || 'LIGHTBOX SIGN',
      font: `${font} Font face`,
      size: `${size} (${shape} shape)`,
      sizeCode: shape.toUpperCase().substring(0, 3),
      color: `${colorGlowMap[ledColor].name} illumination`,
      colorHex: colorGlowMap[ledColor].hex,
      colorGlowHex: colorGlowMap[ledColor].hex,
      backingType: `Casing: Premium Powder Coated Satin Black Aluminum Cabinet (${faceStyle === 'stencil-cutout' ? 'Laser-Cut Stencil Stencil' : 'Opal Acrylic Full-Face'})`,
      backingColor: 'Satin Powder Black',
      mounting: `${bracketStyle.replace('-', ' ').toUpperCase()} mount arm`,
      dimmerRemote: isLedOn,
      placement: 'Outdoor',
      plugType: 'US',
      customNotes: `Logo upload file: ${mockFile || 'none'}. Wall styling preview: ${wallBackground}. Ambient setting during order: ${isNight ? 'Dark Night' : 'Daylight'}. Notes: ${notes}`,
      price: totalPrice
    };

    onAddToCart(customObj);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="lightbox-builder-root">
      {/* Dynamic Floating Toast notification */}
      {showAlert && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-950 border border-slate-800 text-white px-6 py-4.5 rounded-2xl shadow-2xl flex items-center gap-3.5 animate-bounce-short max-w-sm">
          <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-7 w-7 rounded-full flex items-center justify-center font-black text-xs text-slate-950 shrink-0">✓</div>
          <div>
            <h5 className="text-xs font-black font-mono tracking-wide">LIGHTBOX SIGN DISPATCHED TO CART</h5>
            <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">Casing blueprints, electrical adapters, and layout proofs compiled successfully.</p>
          </div>
        </div>
      )}

      {/* Modern Header Banner */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <span className="text-[10px] uppercase font-black text-indigo-600 tracking-widest font-mono bg-indigo-50 px-2.5 py-1 rounded-md">PROFESSIONAL GRADE SIGNAGE</span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2.5">Custom Double-Sided Projection Lightboxes</h1>
          <p className="text-xs text-slate-550 mt-1.5 max-w-2xl leading-relaxed">
            Engineered specifically for high street retail, luxury coffee houses, premium bars, and barbershops. Completely weatherized, double-sided cast enclosures featuring premium LEDs and state-of-the-art wall projections.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono bg-slate-50 border border-slate-100 px-3.5 py-2 rounded-xl shrink-0 self-start md:self-auto">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>UL-LISTED OUTDOOR WATERPROOF</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Interactive Visualizer Canvas Stage (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col gap-4" id="lightbox-preview-stage">
          <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-4">
            
            {/* Header toolbar stats */}
            <div className="flex items-center justify-between mb-3 px-1 text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <span className={`inline-block h-2 w-2 rounded-full ${isLedOn ? 'bg-emerald-500 animate-pulse' : 'bg-slate-350'}`}></span>
                Pre-Render Preview Screen
              </span>
              <span className="text-pink-600 bg-pink-50 border border-pink-100/50 px-2.5 py-0.5 rounded-full text-[9px] font-black">
                3D CASTING
              </span>
            </div>

            {/* Core Interactive Wall Backing Box container */}
            <div 
              className="w-full min-h-[440px] rounded-2xl flex flex-col items-center justify-center p-8 relative overflow-hidden text-center select-none shadow-inner transition-all duration-700"
              style={{
                backgroundImage: `url(${backgroundThemes[wallBackground].url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Day / Night ambient lighting gradient tint layer overlay */}
              <div 
                className="absolute inset-0 transition-opacity duration-700 pointer-events-none"
                style={{
                  backgroundColor: '#090d16',
                  opacity: isNight ? 0.85 : 0.25
                }}
              />

              {/* Active Radiating Ambient Light spill throw onto wall behind the metal bracket base */}
              {isLedOn && (
                <div 
                  className="absolute left-[30px] top-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full blur-[65px] pointer-events-none transition-all duration-700 opacity-90 mix-blend-screen"
                  style={{
                    background: `radial-gradient(circle, ${colorGlowMap[ledColor].hex}bf 0%, ${colorGlowMap[ledColor].hex}25 50%, transparent 100%)`,
                    opacity: isNight ? 0.95 : 0.45,
                  }}
                />
              )}

              {/* Bracket Mounting Arms rendering dynamically via SVG projection */}
              <div className="relative z-10 flex items-center justify-start w-full max-w-[310px]" id="projector-visual-arm-container">
                
                {/* 1. Classic Scrollwork Bracket SVG */}
                {bracketStyle === 'classic-scroll' && (
                  <svg 
                    className="absolute left-[-22px] top-1/2 -translate-y-1/2 w-[72px] h-[130px] pointer-events-none transition-all duration-300 z-10"
                    style={{
                      color: '#0f172a',
                      filter: isNight ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' : 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))'
                    }} 
                    viewBox="0 0 100 130" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="7" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    {/* Main bar */}
                    <path d="M10,65 L85,65" />
                    {/* Mounting block to wall */}
                    <path d="M10,15 L10,115" strokeWidth="12" />
                    {/* Fancy curls decorative elements */}
                    <path d="M10,15 C45,15 50,65 50,65" strokeWidth="4" />
                    <path d="M10,115 C45,115 50,65 50,65" strokeWidth="4" />
                    <path d="M40,65 C45,40 75,35 75,65" strokeWidth="4.5" />
                    {/* Mount rivets */}
                    <circle cx="10" cy="22" r="5" fill="#475569" />
                    <circle cx="10" cy="108" r="5" fill="#475569" />
                  </svg>
                )}

                {/* 2. Modern Slim Anodized Bar SVG */}
                {bracketStyle === 'modern-slim' && (
                  <svg 
                    className="absolute left-[-22px] top-1/2 -translate-y-1/2 w-[72px] h-[40px] pointer-events-none transition-all duration-300 z-10" 
                    style={{
                      color: '#020617',
                      filter: isNight ? 'drop-shadow(0 2.5px 5px rgba(0,0,0,0.85))' : 'drop-shadow(0 1px 2px rgba(0,0,0,0.15))'
                    }}
                    viewBox="0 0 100 50" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="14" 
                    strokeLinecap="round"
                  >
                    <path d="M15,25 L85,25" />
                    <path d="M15,5 L15,45" strokeWidth="18" />
                    {/* Hex mounting bolts */}
                    <circle cx="15" cy="10" r="4" fill="#64748b" />
                    <circle cx="15" cy="40" r="4" fill="#64748b" />
                  </svg>
                )}

                {/* 3. Heavy-Duty Industrial Truss Strut SVG */}
                {bracketStyle === 'industrial-strut' && (
                  <svg 
                    className="absolute left-[-22px] top-[-30px] w-[72px] h-[160px] pointer-events-none transition-all duration-300 z-10" 
                    style={{
                      color: '#1e293b',
                      filter: isNight ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))' : 'drop-shadow(0 1px 2px rgba(0,0,0,0.2))'
                    }}
                    viewBox="0 0 100 170" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="7" 
                    strokeLinecap="round"
                  >
                    {/* Horizontal bar */}
                    <path d="M10,130 L85,130" strokeWidth="9" />
                    {/* Angled Tension Steel Rod Cable */}
                    <path d="M10,30 L85,130" strokeWidth="4.5" strokeDasharray="2 1" />
                    {/* Long rugged plate */}
                    <path d="M10,15 L10,155" strokeWidth="14" />
                    {/* Heavy duty hardware rivets */}
                    <circle cx="10" cy="22" r="5" fill="#94a3b8" />
                    <circle cx="10" cy="130" r="5" fill="#94a3b8" />
                  </svg>
                )}

                {/* Simulated Spacer spacer block to project from the wall */}
                <div className="w-[50px] shrink-0 pointer-events-none"></div>

                {/* Dynamic Cast Lightbox Shell Casing */}
                <div 
                  className={`flex flex-col items-center justify-center p-3.5 aspect-square transition-all duration-500 select-none relative ${
                    shape === 'Circular' ? 'rounded-full w-52 h-52' :
                    shape === 'Square' ? 'rounded-3xl w-52 h-52' :
                    'rounded-xl w-60 h-36'
                  } ${
                    // Face Style Coloring Layout
                    faceStyle === 'stencil-cutout'
                      ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-[7px] border-slate-950 shadow-2xl'
                      : (isLedOn 
                          ? 'bg-neutral-50 border-[7px] border-slate-900' 
                          : 'bg-slate-200/95 border-[7px] border-slate-700')
                  }`}
                  style={{
                    // Active Radiating Ambient Face or Letter Shadow
                    boxShadow: isLedOn 
                      ? (faceStyle === 'full-face'
                          ? `0 0 45px ${colorGlowMap[ledColor].glowColor}, 0 0 15px rgba(255,255,255,0.4)`
                          : `0 4px 20px rgba(0,0,0,0.9)`) 
                      : '0 8px 16px rgba(0,0,0,0.65)',
                    textShadow: (isLedOn && faceStyle === 'stencil-cutout')
                      ? `0 0 12px ${colorGlowMap[ledColor].glowColor}, 0 0 5px ${colorGlowMap[ledColor].glowColor}`
                      : 'none'
                  }}
                >
                  {/* Subtle glass reflection gleam highlight overlay (Classic Full-Face) */}
                  {faceStyle === 'full-face' && (
                    <div className={`absolute inset-0 rounded-inherit bg-gradient-to-tr from-transparent via-white/5 to-white/15 pointer-events-none transition-opacity duration-300 ${isLedOn ? 'opacity-100' : 'opacity-0'}`}></div>
                  )}

                  {/* Hardware rivets representing industrial heavy casing around the sign circumference */}
                  {shape === 'Circular' && (
                    <>
                      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-xs pointer-events-none" />
                      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-xs pointer-events-none" />
                      <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-xs pointer-events-none" />
                      <div className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-xs pointer-events-none" />
                    </>
                  )}
                  {(shape === 'Square' || shape === 'Rectangular') && (
                    <>
                      <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-xs pointer-events-none" />
                      <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-xs pointer-events-none" />
                      <div className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-xs pointer-events-none" />
                      <div className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-slate-800/80 border border-slate-700 shadow-xs pointer-events-none" />
                    </>
                  )}

                  {/* Integrated Face Blueprint Elements spacing container */}
                  <div className="flex flex-col items-center justify-center w-full h-full gap-1 z-10 py-1 select-none">
                    
                    {/* Est Label Tag */}
                    <div className={`text-[8px] uppercase font-mono font-black tracking-widest pointer-events-none ${
                        faceStyle === 'stencil-cutout' 
                          ? (isLedOn ? colorGlowMap[ledColor].textClass : 'text-slate-600')
                          : 'text-slate-400'
                      }`}
                      style={{ letterSpacing: '0.15em' }}
                    >
                      EST. 2026 • {shape.toUpperCase().slice(0, 3)}
                    </div>

                    {/* Integrated Picture Graphic Vector */}
                    {graphicPreset !== 'none' && (
                      <div className="my-1.5 flex items-center justify-center pointer-events-none select-none">
                        {renderPresetGraphic(graphicPreset, colorGlowMap[ledColor].hex)}
                      </div>
                    )}

                    {/* Sign text lettering display inside housing */}
                    <h4 
                      className={`font-black tracking-tight leading-none uppercase text-center flex items-center justify-center w-full px-2 overflow-hidden select-none transition-colors duration-300 ${fontFamilies[font]} ${
                        faceStyle === 'stencil-cutout'
                          ? (isLedOn 
                              ? `text-white filter drop-shadow-[0_0_5px_${colorGlowMap[ledColor].glowColor}]` 
                              : 'text-slate-800')
                          : (isLedOn 
                              ? (ledColor === 'daylight' ? 'text-slate-950' : colorGlowMap[ledColor].textClass)
                              : 'text-slate-600')
                      }`}
                      style={{
                        fontSize: graphicPreset !== 'none' ? '10px' : '13px',
                        maxHeight: '34px',
                        marginTop: graphicPreset === 'none' ? '4px' : '0'
                      }}
                    >
                      {text || 'YOUR BRAND'}
                    </h4>

                  </div>

                  {/* Attachment active notification tag */}
                  {mockFile && (
                    <div className={`absolute bottom-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[7px] font-mono font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wider ${isLedOn ? 'animate-pulse' : ''}`}>
                      • GRAPHIC LINKED •
                    </div>
                  )}

                  {/* Outer cast steel casing shadow depth layer rim */}
                  <div className="absolute inset-[-7px] border border-white/10 rounded-inherit pointer-events-none"></div>
                </div>

              </div>

              {/* Technical Blueprint Info Overlay */}
              <div className="absolute bottom-3.5 left-4 text-[9px] font-mono text-slate-450 tracking-wide bg-slate-950/60 px-2.5 py-1 rounded-md select-none border border-slate-800/40">
                CAM: {bracketStyle.replace('-', ' ').toUpperCase()}
              </div>

              <div className="absolute bottom-3.5 right-4 text-[9px] font-mono text-slate-450 tracking-wide bg-slate-950/60 px-2.5 py-1 rounded-md select-none border border-slate-800/40">
                Finish: IP67 Waterproof Matte Black Casing
              </div>
            </div>

            {/* Stage Interactive Wall Backdrop & Power Switches Toolbar control */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-slate-150/40 p-3 rounded-2xl border border-slate-200/50 text-xs font-mono">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-slate-500 text-[10px] font-bold">WALL MODE:</span>
                <div className="flex gap-1">
                  {(Object.keys(backgroundThemes) as Array<keyof typeof backgroundThemes>).map((key) => (
                    <button
                      key={key}
                      onClick={() => setWallBackground(key)}
                      className={`px-2 py-1 text-[9.5px] font-semibold border rounded-lg transition ${wallBackground === key ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'}`}
                      title={`Switch backdrop to ${backgroundThemes[key].name}`}
                    >
                      {key.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 select-none shrink-0">
                {/* Day / Night switch trigger */}
                <button
                  type="button"
                  onClick={() => setIsNight(!isNight)}
                  className={`p-2 rounded-xl border flex items-center justify-center transition-all ${isNight ? 'bg-indigo-950/70 text-indigo-300 border-indigo-900/60' : 'bg-amber-50 text-amber-600 border-amber-200'}`}
                  title="Toggle Day/Night environment ambient light"
                >
                  {isNight ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
                </button>

                {/* Power switch indicator */}
                <button
                  type="button"
                  onClick={() => setIsLedOn(!isLedOn)}
                  className={`px-3 py-1.5 text-[10px] font-black rounded-xl border tracking-widest uppercase flex items-center gap-1.5 transition ${isLedOn ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-slate-200 text-slate-500 border-slate-350'}`}
                  title="Force light source transformer on/off"
                >
                  <Lightbulb className={`h-3.5 w-3.5 ${isLedOn ? 'fill-current animate-pulse' : ''}`} />
                  {isLedOn ? 'ON' : 'OFF'}
                </button>
              </div>

            </div>

          </div>

          {/* Quick Informational Tooltips and Trust factors */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4.5 text-[11px] text-slate-500 space-y-2.5 font-sans leading-relaxed">
            <span className="text-[10px] uppercase font-black tracking-wider text-slate-400 font-mono block">SIGNAGE SHOP CRAFT DETAILS</span>
            <div className="flex items-start gap-2.5 font-semibold text-slate-600 text-xs">
              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Pre-Wired Transformers:</strong> Includes certified MeanWell® outdoor transformer packs connected to clean water-tight quick cords.</span>
            </div>
            <div className="flex items-start gap-2.5 font-semibold text-slate-600 text-xs">
              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Double-Sided Visibility:</strong> Dynamic light output on both sides of high-density cast opal acrylic sheet panels.</span>
            </div>
            <p className="text-[10px] text-slate-400 pl-6 select-none font-medium">
              * Shipped with custom full-size anchor bolt layout sheets to guarantee quick mounting configuration on masonry or concrete pillars.
            </p>
          </div>

        </div>

        {/* Right Column: Customizer Configuration Controls (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6" id="lightbox-configurator">
          
          {/* Section 1: Silhouette and Dimensions */}
          <div>
            <label className="text-xs font-black text-slate-800 uppercase tracking-widest font-mono flex items-center justify-between mb-3.5">
              <span>STEP 1: CABINET SILHOUETTE FRAME</span>
              <span className="text-slate-400 text-[10px] font-normal">Shape</span>
            </label>
            
            <div className="grid grid-cols-3 gap-3">
              {(['Circular', 'Square', 'Rectangular'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setShape(s)}
                  className={`py-4 px-2 text-xs font-extrabold border-2 rounded-2xl transition flex flex-col items-center justify-center gap-1.5 ${shape === s ? 'bg-slate-900 border-slate-900 text-white shadow-md' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  title={`Select cabinet shape ${s}`}
                >
                  <span className={`h-5 w-5 border-2 rounded-sm ${shape === s ? 'border-indigo-400' : 'border-slate-300'} ${s === 'Circular' ? 'rounded-full' : s === 'Square' ? 'rounded-md' : 'w-7 h-4 rounded-xs'}`}></span>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Face Illumination Style (STENCIL VS OPAL GLOW) */}
          <div className="bg-slate-50/70 p-4 border border-slate-150/80 rounded-2xl">
            <label className="text-xs font-black text-slate-800 uppercase tracking-widest font-mono flex items-center justify-between mb-1">
              <span>STEP 2: ARMORED FACE GLASS DESIGN</span>
              <span className="text-indigo-600 font-extrabold text-[9.5px]">CUSTOM CUTS</span>
            </label>
            <p className="text-[11px] text-slate-400 mb-3.5 leading-snug">Choose how the light emits from the double-sided cabinet face panels:</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              
              {/* Option A: Opal full-face */}
              <button
                type="button"
                onClick={() => setFaceStyle('full-face')}
                className={`p-4 text-left border-2 rounded-xl transition ${faceStyle === 'full-face' ? 'bg-white border-indigo-600 ring-2 ring-indigo-50 shadow-sm' : 'bg-white/60 border-slate-200 hover:bg-slate-50 text-slate-600'}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-extrabold text-slate-800">Opal Acrylic Screen</span>
                  {faceStyle === 'full-face' && <span className="h-2 w-2 rounded-full bg-indigo-600"></span>}
                </div>
                <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Dynamic Full-Face light emittance. The entire circular or square panel radiates fully. Excellent option for solid text or colored icon logos.</p>
                <span className="inline-block mt-2 font-mono text-[10px] font-black text-indigo-500">Daylight Standard (+$0)</span>
              </button>

              {/* Option B: Cutout Stencil */}
              <button
                type="button"
                onClick={() => setFaceStyle('stencil-cutout')}
                className={`p-4 text-left border-2 rounded-xl transition ${faceStyle === 'stencil-cutout' ? 'bg-white border-indigo-600 ring-2 ring-indigo-50 shadow-sm' : 'bg-white/60 border-slate-200 hover:bg-slate-50 text-slate-600'}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-extrabold text-slate-800">Laser-Cut Stencil Face</span>
                  {faceStyle === 'stencil-cutout' && <span className="h-2 w-2 rounded-full bg-indigo-600"></span>}
                </div>
                <p className="text-[10px] text-slate-400 font-medium leading-relaxed">The aluminum face plate is laser cut with custom translucent typography. Only the letters glow out, leaving the body matte-black. Ultra-premium architectural touch.</p>
                <span className="inline-block mt-2 font-mono text-[10px] font-black text-indigo-500">Premium Upgrade (+$40)</span>
              </button>

            </div>
          </div>

          {/* Section 3: Choose Brand Picture Logo Preset */}
          <div className="border-t border-slate-100">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono flex items-center justify-between mb-3 px-0.5">
              <span>STEP 3: BRAND LOGO GRAPHIC PICTURE</span>
              <span className="text-[10px] text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-md">PRO GRAPHICS INCLUDED</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {graphicOptions.map((opt) => {
                const isSelected = graphicPreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectPreset(opt.id)}
                    className={`py-3 px-2 rounded-xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                      isSelected
                        ? 'bg-gradient-to-br from-indigo-50 to-white border-indigo-650 ring-2 ring-indigo-50 shadow-xs'
                        : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="text-base">{opt.label.split(' ')[0]}</span>
                    <span className="text-[10.5px] font-extrabold leading-none tracking-tight block">
                      {opt.label.split(' ').slice(1).join(' ')}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-slate-400 mt-2 px-0.5">Selecting a preset automatically coordinates professional styling parameters.</p>
          </div>

          {/* Section 4: Wording / Lettering and Font Layout */}
          <div>
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2 px-0.5">
              STEP 4: SIGNBOARD TEXT LETTERING
            </label>
            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="text"
                className="flex-grow text-xs font-bold text-slate-800 bg-slate-50 hover:bg-slate-100/50 border border-slate-200 focus:border-indigo-600 p-3.5 rounded-xl outline-none transition"
                placeholder="e.g., COFFEE & CO."
                value={text}
                onChange={(e) => setText(e.target.value.toUpperCase().slice(0, 24))}
                id="lightbox-text-input"
              />

              <div className="flex bg-slate-100 border border-slate-250 rounded-xl p-1 shrink-0 font-mono text-xs font-extrabold">
                {(['Space', 'Inter', 'Serif', 'Mono'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFont(f)}
                    className={`px-3 py-2 text-[10.5px] rounded-lg transition ${font === f ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-650 hover:text-slate-900'}`}
                    title={`Change lettering font alignment to ${f}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-1.5 px-0.5">Recommended limit: 24 uppercase capital characters for clear legibility on distance facades.</p>
          </div>

          {/* Section 5: Size selections */}
          <div>
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-3 px-0.5 animate-fade-in">
              STEP 5: OUTER CABINET DIAMETER & SCALE
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sizeOptions.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => setSize(opt.label)}
                  className={`p-3.5 rounded-xl border flex justify-between items-center transition ${size === opt.label ? 'bg-slate-50/80 border-indigo-600 text-indigo-700 ring-1 ring-indigo-50 shadow-xs' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  title={`Select layout diameter ${opt.label}`}
                >
                  <span className="text-xs font-extrabold">{opt.label}</span>
                  <span className="text-xs font-bold font-mono text-slate-900">${opt.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 6: LED Illumination Temperature Kelvin spectrum */}
          <div>
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-3 px-0.5">
              STEP 6: LED COLOR TEMPERATURE spectrum & TINT
            </label>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {(Object.keys(colorGlowMap) as Array<keyof typeof colorGlowMap>).map((colorKey) => {
                const col = colorGlowMap[colorKey];
                const isSelected = ledColor === colorKey;
                return (
                  <button
                    key={colorKey}
                    onClick={() => setLedColor(colorKey)}
                    className={`p-3.5 rounded-xl border flex flex-col items-start gap-1.5 text-left transition ${isSelected ? 'bg-slate-50/80 border-indigo-600 ring-1 ring-indigo-50' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full border border-slate-300" style={{ backgroundColor: col.hex }}></span>
                      <span className="text-[10px] font-extrabold text-slate-800 leading-none">{col.name.split(' (')[0]}</span>
                    </div>
                    <span className="text-[9.5px] font-mono text-slate-400 font-bold">
                      {col.priceAddition > 0 ? `+ $${col.priceAddition}` : 'Free Standard'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 7: Mounting Brackets choices */}
          <div>
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-3 px-0.5">
              STEP 7: WALL MOUNTING BRACKET ARCHITECTURE
            </label>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              
              {/* Slim */}
              <button
                type="button"
                onClick={() => setBracketStyle('modern-slim')}
                className={`p-4 text-left border-2 rounded-xl transition ${bracketStyle === 'modern-slim' ? 'bg-zinc-50 border-indigo-600' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
              >
                <span className="block text-xs font-black text-slate-800">Modern Minimal Slim</span>
                <p className="text-[9px] text-slate-400 leading-snug mt-1 font-medium">Clean rectangular black matte arm. High architecture aesthetic.</p>
                <span className="block mt-2 font-mono text-[9px] font-black text-slate-500">Standard (+$0)</span>
              </button>

              {/* Scroll */}
              <button
                type="button"
                onClick={() => setBracketStyle('classic-scroll')}
                className={`p-4 text-left border-2 rounded-xl transition ${bracketStyle === 'classic-scroll' ? 'bg-zinc-50 border-indigo-600' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
              >
                <span className="block text-xs font-black text-slate-800">Victorian Scrollwork</span>
                <p className="text-[9px] text-slate-400 leading-snug mt-1 font-medium">Classic hand-forged wrought iron ornament curls. Ideal for heritage streets.</p>
                <span className="block mt-2 font-mono text-[9px] font-black text-slate-500">Prestige (+$25)</span>
              </button>

              {/* Industrial */}
              <button
                type="button"
                onClick={() => setBracketStyle('industrial-strut')}
                className={`p-4 text-left border-2 rounded-xl transition ${bracketStyle === 'industrial-strut' ? 'bg-zinc-50 border-indigo-600' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
              >
                <span className="block text-xs font-black text-slate-800">Heavy Industrial Truss</span>
                <p className="text-[9px] text-slate-400 leading-snug mt-1 font-medium">Equipped with steel tension stay-wire chain. Looks solid and raw.</p>
                <span className="block mt-2 font-mono text-[9px] font-black text-indigo-500">Rugged (+$15)</span>
              </button>

            </div>
          </div>

          {/* Section 7: Graphic Attachment & Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2 px-0.5">
                STEP 7: UPLOAD GRAPHICAL VECTOR / LOGO (OPTIONAL)
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 text-center hover:bg-slate-50 transition cursor-pointer relative" id="file-uploader-drag-section">
                <input type="file" accept=".svg,.ai,.pdf,.png,.jpg" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileUpload} />
                <UploadCloud className="h-7 w-7 text-indigo-500 mx-auto" />
                <p className="text-[11px] font-black text-slate-800 mt-2 truncate">
                  {mockFile ? `Linked: ${mockFile}` : 'Drag logo file or tap here'}
                </p>
                <p className="text-[9px] text-slate-400 mt-0.5 leading-tight">Accepts premium vectors SVG, Adobe AI files, PDFs, or transparent PNGs.</p>
              </div>
            </div>

            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2 px-0.5">
                BLUEPRINTS DISPATCH SPECIAL DIRECTIVES
              </label>
              <textarea
                className="w-full h-[110px] text-xs font-semibold text-slate-700 placeholder-slate-400 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:border-indigo-600 p-3.5 rounded-2xl outline-none resize-none transition"
                placeholder="e.g. Please extend bracket arm to 15 inches, or request custom color RAL paint matching..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                id="lightbox-notes-input"
              />
            </div>

          </div>

          {/* Checkout & Real-time Bill Breakdown section */}
          <div className="bg-slate-950 text-white p-5 sm:p-6.5 rounded-2xl" id="lightbox-checkout-summary">
            
            {/* Breakdown table items */}
            <div className="flex flex-col gap-2 border-b border-slate-800 pb-4 mb-4 text-[10px] sm:text-xs font-mono text-slate-400 select-none">
              <div className="flex justify-between items-center">
                <span>Cabinet Unit ({size.split(' ')[0]} {shape} shape)</span>
                <span className="font-bold text-white">${basePriceValue}.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Face panel finishing style ({faceStyle === 'stencil-cutout' ? 'Laser-Cut Stencil' : 'Opal Acrylic Full Face'})</span>
                <span className="font-bold text-white">+${stencilPremium}.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Wall anchor assembly structure ({bracketStyle.replace('-', ' ')})</span>
                <span className="font-bold text-white">+${bracketPremium}.00</span>
              </div>
              <div className="flex justify-between items-center">
                <span>LED Illumination temperature spectra ({colorGlowMap[ledColor].name.split(' (')[0]})</span>
                <span className="font-bold text-white">+${ledPremium}.00</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="text-center sm:text-left select-none shrink-0">
                <span className="text-[9px] text-slate-400 font-mono font-black tracking-widest block uppercase">FABRICATION CONTRACT TOTAL</span>
                <span className="text-3xl font-black text-white tracking-tight font-mono text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-300">
                  ${totalPrice}.00 <span className="text-xs text-slate-400 font-sans font-medium">USD</span>
                </span>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-9 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition hover:-translate-y-0.5 shadow-lg active:translate-y-0 cursor-pointer text-xs uppercase tracking-wide font-mono"
                id="add-lightbox-cart-btn"
              >
                <ShoppingBag className="h-4.5 w-4.5 shrink-0" />
                Add Lightbox sign to Cart
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
