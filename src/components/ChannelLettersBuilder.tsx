import React, { useState, useEffect } from 'react';
import { Layers, HelpCircle, Hammer, ShoppingBag, Eye, Star, Sun, Moon, Sparkles, MoveRight, Check, ShieldCheck } from 'lucide-react';
import { CustomSign } from '../types';

interface ChannelLettersBuilderProps {
  onAddToCart: (customSign: CustomSign) => void;
}

export default function ChannelLettersBuilder({ onAddToCart }: ChannelLettersBuilderProps) {
  const [text, setText] = useState('HELVETICA');
  const [font, setFont] = useState('Helvetica Bold');
  const [letterHeight, setLetterHeight] = useState(16); // 16 inches standard
  const [letterType, setLetterType] = useState<'face-lit' | 'halo-lit' | 'face-and-halo'>('halo-lit');
  const [faceColor, setFaceColor] = useState({ name: 'Brushed Gold', hex: '#d4af37', glow: '#ffd700' });
  const [returnColor, setReturnColor] = useState('Anodized Black Metal');
  const [returnDepth, setReturnDepth] = useState('3 Inches');
  const [mountingStyle, setMountingStyle] = useState('Flush Stud Spacers');
  const [hasPermit, setHasPermit] = useState(false);
  const [price, setPrice] = useState(0);
  const [showAlert, setShowAlert] = useState(false);

  // Advanced Visual Controls
  const [isNight, setIsNight] = useState(true);
  const [wallpaper, setWallpaper] = useState<'brick' | 'concrete' | 'wood' | 'studio'>('concrete');
  const [letterSpacing, setLetterSpacing] = useState(16); // px spacing
  const [isPerspective3D, setIsPerspective3D] = useState(true);

  const fonts = ['Helvetica Bold', 'Bebas Neue', 'Oswald', 'Montserrat', 'Cinzel', 'Syncopate'];
  const heights = [10, 12, 14, 16, 18, 20, 22, 24];
  
  const faceColors = [
    { name: 'Brushed Gold', hex: '#d4af37', glow: '#ffcc00' },
    { name: 'Polished Silver', hex: '#e2e8f0', glow: '#f1f5f9' },
    { name: 'Ruby Core Red', hex: '#dc2626', glow: '#ff2222' },
    { name: 'Marine Deep Blue', hex: '#1d4ed8', glow: '#2277ff' },
    { name: 'Corporate Teal', hex: '#0f766e', glow: '#14f3e5' },
    { name: 'Pure LED White', hex: '#f8fafc', glow: '#ffffff' }
  ];

  const returnColorsMap = {
    'Anodized Black Metal': { hex: '#111827', name: 'Anodized Black Metal (Matte)' },
    'Polished Mirror Chrome': { hex: '#94a3b8', name: 'Polished Mirror Chrome' },
    'Brushed Aluminum Silver': { hex: '#cbd5e1', name: 'Brushed Aluminum Silver' },
    'Polished Brass Bronze': { hex: '#92400e', name: 'Polished Brass Bronze' },
    'Plain Coated White Aluminum': { hex: '#f1f5f9', name: 'Plain Coated White Aluminum' }
  };

  const backgroundThemes = {
    concrete: {
      name: 'Industrial Concrete',
      url: 'https://images.unsplash.com/photo-1531685222403-f928502d2b30?auto=format&fit=crop&q=80&w=800',
    },
    brick: {
      name: 'Vintage Red Brick',
      url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800',
    },
    wood: {
      name: 'Charcoal Slatted Panels',
      url: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&q=80&w=800',
    },
    studio: {
      name: 'Soft Off-White Stucco',
      url: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800',
    }
  };

  const fontFamilies = {
    'Helvetica Bold': "'Montserrat', 'Inter', sans-serif",
    'Bebas Neue': "'Bebas Neue', Arial, sans-serif",
    'Oswald': "'Oswald', sans-serif",
    'Montserrat': "'Montserrat', sans-serif",
    'Cinzel': "'Cinzel', serif",
    'Syncopate': "'Syncopate', sans-serif"
  };

  useEffect(() => {
    const charCount = text.replace(/\s/g, '').length || text.length;
    let pricePerLetter = 48; // Base 3D fabrication component
    
    // Height multiplier
    pricePerLetter += (letterHeight - 10) * 8; 

    // Depth return premium
    if (returnDepth === '5 Inches') pricePerLetter += 12;
    else if (returnDepth === '3 Inches') pricePerLetter += 5;

    // Return Color premium
    if (returnColor !== 'Anodized Black Metal') pricePerLetter += 8;

    // Spacing spacing can premium
    if (letterSpacing > 25) pricePerLetter += 2;

    // Glow technology multiplier
    if (letterType === 'face-and-halo') pricePerLetter += 28;
    else if (letterType === 'halo-lit') pricePerLetter += 18;

    let subtotal = charCount * pricePerLetter;
    
    // Add raceway mounting or specialized returns
    if (mountingStyle.includes('Raceway')) subtotal += 140; 
    
    setPrice(subtotal);
  }, [text, font, letterHeight, letterType, faceColor, returnColor, returnDepth, mountingStyle, letterSpacing]);

  // Adjust brightness of return color hex helper
  const adjustColorBrightness = (hex: string, factor: number) => {
    let cleanHex = hex.replace('#', '');
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split('').map(c => c + c).join('');
    }
    let r = parseInt(cleanHex.substring(0, 2), 16);
    let g = parseInt(cleanHex.substring(2, 4), 16);
    let b = parseInt(cleanHex.substring(4, 6), 16);

    r = Math.min(255, Math.max(0, Math.round(r * factor)));
    g = Math.min(255, Math.max(0, Math.round(g * factor)));
    b = Math.min(255, Math.max(0, Math.round(b * factor)));

    const rs = r.toString(16).padStart(2, '0');
    const gs = g.toString(16).padStart(2, '0');
    const bs = b.toString(16).padStart(2, '0');

    return `#${rs}${gs}${bs}`;
  };

  // Generate individual 3D letter text shadows
  const generate3DExtrusionTextShadow = (
    returnHex: string,
    type: 'face-lit' | 'halo-lit' | 'face-and-halo',
    glowHex: string,
    isLedOn: boolean,
    isNight: boolean
  ) => {
    const depthLayers = returnDepth === '2 Inches' ? 4 : returnDepth === '3 Inches' ? 8 : 14;
    const shadows: string[] = [];

    // 3D cast returns extrusion layers
    for (let i = 1; i <= depthLayers; i++) {
      const opacityFactor = 1 - (i / depthLayers) * 0.35;
      shadows.push(`${i}px ${i}px 0px ${adjustColorBrightness(returnHex, opacityFactor)}`);
    }

    const offset = depthLayers;

    if (isLedOn) {
      if (type === 'halo-lit' || type === 'face-and-halo') {
        const spread = isNight ? '55px' : '30px';
        const glowOpacity = isNight ? '0.85' : '0.45';
        shadows.push(
          `${offset}px ${offset}px ${spread} ${glowHex}`,
          `${offset}px ${offset}px 20px ${glowHex}`,
          `${offset}px ${offset}px 8px rgba(255, 255, 255, 0.8)`
        );
      } else {
        shadows.push(
          `${offset}px ${offset}px 14px rgba(0, 0, 0, 0.75)`,
          `0 0 12px ${glowHex}`
        );
      }
    } else {
      const shadowOpacity = isNight ? '0.9' : '0.3';
      shadows.push(`${offset + 2}px ${offset + 2}px 12px rgba(0, 0, 0, ${shadowOpacity})`);
    }

    return shadows.join(', ');
  };

  const getLetterFaceColor = (
    type: 'face-lit' | 'halo-lit' | 'face-and-halo',
    colorObj: typeof faceColor,
    isLedOn: boolean
  ) => {
    if (type === 'halo-lit') {
      // Solid metal screen face
      return colorObj.hex;
    } else {
      // Front glowing acrylic
      return isLedOn ? '#ffffff' : colorObj.hex;
    }
  };

  const handleAddLetters = () => {
    const lettersSign: CustomSign = {
      type: 'channel-letter',
      text: text || 'STUDIO',
      font: font,
      size: `${letterHeight} Inches Tall (Total letters count: ${text.replace(/\s/g, '').length})`,
      sizeCode: `${letterHeight}IN`,
      color: `${letterType.toUpperCase()} - ${faceColor.name} Casing`,
      colorHex: faceColor.hex,
      colorGlowHex: faceColor.glow,
      backingType: `Return metal: ${returnColor} (Depth: ${returnDepth}) with spacing ${letterSpacing}px`,
      backingColor: returnColor,
      mounting: mountingStyle,
      dimmerRemote: true,
      placement: 'Outdoor',
      plugType: 'US/HARDWIRED',
      customNotes: `Visual setting: Wallpaper: ${wallpaper}, lighting: ${isNight ? 'Night' : 'Day'}, Perspective active: ${isPerspective3D ? 'Yes' : 'No'}`,
      price: price
    };

    onAddToCart(lettersSign);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3500);
  };

  const lettersArray = text.split('');
  const returnHex = returnColorsMap[returnColor as keyof typeof returnColorsMap]?.hex || '#111827';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="letters-builder-root">
      
      {/* Global fonts injector stylesheet tag */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@800;900&family=Oswald:wght@700&family=Cinzel:wght@800&family=Syncopate:wght@700&display=swap');
      `}</style>

      {/* Alert banner for checkout updates */}
      {showAlert && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-950 border border-slate-800 text-white px-6 py-4.5 rounded-2xl shadow-2xl flex items-center gap-3.5 animate-bounce-short max-w-sm">
          <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-7 w-7 rounded-full flex items-center justify-center font-black text-xs text-slate-950 shrink-0">✓</div>
          <div>
            <h5 className="text-xs font-black font-mono tracking-wide">3D SIGN DISPATCHED TO CART</h5>
            <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">Blueprint dimensional scales, mounting spacers, and power transformers checked.</p>
          </div>
        </div>
      )}

      {/* Modern Header Banner */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <span className="text-[10px] uppercase font-black text-indigo-600 tracking-widest font-mono bg-indigo-50 px-2.5 py-1 rounded-md">INDUSTRIAL GRADE SIGNAGE</span>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2.5">3D Custom Lit Channel Letters</h1>
          <p className="text-xs text-slate-550 mt-1.5 max-w-2xl leading-relaxed">
            Premium hand-welded return frame cans, UL-listed high density diode arrays, and high-impact acrylic faces. Built specifically for luxury storefront installations, corporate spaces, and architectural landmarks.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono bg-slate-50 border border-slate-100 px-3.5 py-2 rounded-xl shrink-0 self-start md:self-auto">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>UL-LISTED COMMERCIAL IP67</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Premium Preview Canvas Stage (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-36 bg-slate-50 border border-slate-200 p-4 rounded-3xl" id="channel-preview-stage">
          
          {/* Header toolbar stats */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 mb-3 px-1 text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Orthographic Render
            </span>
            
            {/* Texture and Ambiance Settings Quick Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-0.5 bg-slate-200/50 p-0.5 rounded-lg border border-slate-200">
                <button 
                  onClick={() => setWallpaper('brick')}
                  className={`px-1.5 py-0.5 text-[9px] font-black rounded-sm transition ${wallpaper === 'brick' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-550 hover:text-slate-800'}`}
                  title="Brick Wall Backing"
                >
                  Brick
                </button>
                <button 
                  onClick={() => setWallpaper('concrete')}
                  className={`px-1.5 py-0.5 text-[9px] font-black rounded-sm transition ${wallpaper === 'concrete' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-550 hover:text-slate-800'}`}
                  title="Concrete Wall Backing"
                >
                  Concrete
                </button>
                <button 
                  onClick={() => setWallpaper('wood')}
                  className={`px-1.5 py-0.5 text-[9px] font-black rounded-sm transition ${wallpaper === 'wood' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-550 hover:text-slate-800'}`}
                  title="Wood Panel Backing"
                >
                  Wood
                </button>
                <button 
                  onClick={() => setWallpaper('studio')}
                  className={`px-1.5 py-0.5 text-[9px] font-black rounded-sm transition ${wallpaper === 'studio' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-550 hover:text-slate-800'}`}
                  title="Plain Studio"
                >
                  Studio
                </button>
              </div>

              {/* Day / Night Mode Button */}
              <button
                type="button"
                onClick={() => setIsNight(!isNight)}
                className={`py-0.5 px-2 rounded-lg border-2 flex items-center gap-1 text-[9px] font-black cursor-pointer uppercase ${
                  isNight 
                    ? 'bg-slate-950 text-indigo-300 border-slate-950' 
                    : 'bg-white text-amber-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {isNight ? 'NIGHT' : 'DAY'}
              </button>
            </div>
          </div>

          {/* Interactive Core 3D Rendering Box Area */}
          <div 
            className="w-full min-h-[440px] rounded-2xl flex flex-col items-center justify-center p-8 relative overflow-hidden text-center select-none shadow-inner transition-all duration-700 bg-cover bg-center"
            style={{
              backgroundImage: `url(${backgroundThemes[wallpaper].url})`,
            }}
            id="3d-letters-rendering-box"
          >
            {/* Day / Night ambient lighting gradient shading overlay */}
            <div 
              className="absolute inset-0 transition-opacity duration-700 pointer-events-none z-0"
              style={{
                backgroundColor: '#070a12',
                opacity: isNight ? 0.88 : 0.18
              }}
            />

            {/* Scale visual reference */}
            <div className="absolute bottom-4 right-4 bg-slate-950/55 text-[8.5px] px-2.5 py-1 rounded-md font-mono text-white/90 z-20 select-none border border-white/5 tracking-wider">
              FACADE MODEL VIEW
            </div>

            {/* Height specs tag */}
            <div className="absolute top-4 left-4 bg-white/95 border border-slate-205 shadow-md rounded-xl px-3.5 py-2 font-mono text-[9.5px] leading-relaxed text-slate-650 z-20">
              <div className="font-bold text-slate-800 flex items-center gap-1.5 mb-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                Dimensional Scale
              </div>
              <div>Casing Return: <span className="text-indigo-650 font-extrabold">{returnDepth}</span></div>
              <div>Height: <span className="text-indigo-650 font-extrabold">{letterHeight} Inches / letter</span></div>
            </div>

            {/* 3D letters render container */}
            <div 
              className="relative z-10 flex flex-wrap items-center justify-center w-full max-w-full px-2 py-10 transition-all duration-500"
              style={{
                gap: `${letterSpacing}px`,
                perspective: isPerspective3D ? '1000px' : 'none',
              }}
            >
              {lettersArray.map((char, index) => {
                // Return spaces as blank bounds
                if (char === ' ' || char === '\u00A0') {
                  return (
                    <span 
                      key={`space-${index}`}
                      className="inline-block shrink-0" 
                      style={{ width: `${letterHeight * 1.6}px` }} 
                    />
                  );
                }

                return (
                  <span
                    key={`letter-${index}`}
                    className="relative inline-block transition-all duration-500"
                    style={{
                      fontFamily: fontFamilies[font as keyof typeof fontFamilies] || 'Arial, sans-serif',
                      fontSize: `${letterHeight * 3.4}px`,
                      fontWeight: 900,
                      lineHeight: '0.85',
                      letterSpacing: 'normal',
                      color: getLetterFaceColor(letterType, faceColor, true),
                      
                      // 3D Angle Orthographic rotate alignment
                      transform: isPerspective3D 
                        ? 'rotateY(-14deg) rotateX(8deg) translateZ(5px)' 
                        : 'none',

                      // Layered extrusions simulating standard metal channel returns
                      textShadow: generate3DExtrusionTextShadow(returnHex, letterType, faceColor.glow, true, isNight),
                      transitionDelay: `${index * 20}ms`
                    }}
                  >
                    {/* Visual Overlay representing the front acrylic plate face gloss gloss */}
                    {letterType !== 'halo-lit' && (
                      <span 
                        className="absolute inset-0 select-none pointer-events-none opacity-20 bg-gradient-to-tr from-transparent via-white/10 to-white/40 mix-blend-overlay"
                        style={{
                          WebkitTextStroke: '1px rgba(255, 255, 255, 0.45)'
                        }}
                      />
                    )}
                    {char}
                  </span>
                );
              })}
            </div>

            <div className="absolute bottom-4 left-4 text-[9px] font-mono text-slate-350 z-20 flex items-center gap-1.5">
              <span>Finish: Metal Return Cans in {returnColor}</span>
            </div>

          </div>

          {/* Perspective View Angle Controls Toolbar */}
          <div className="mt-4 flex items-center justify-between gap-3 bg-slate-100 p-2.5 rounded-2xl border border-slate-200 text-xs font-mono">
            <span className="text-[10px] text-slate-500 font-bold px-1 uppercase">3D RENDERING SYSTEM:</span>

            <button
              type="button"
              onClick={() => setIsPerspective3D(!isPerspective3D)}
              className={`px-3 py-1.5 text-[10px] font-black rounded-lg border transition ${isPerspective3D ? 'bg-indigo-600 border-indigo-650 text-white shadow-xs' : 'bg-white border-slate-250 text-slate-600 hover:bg-slate-50'}`}
              title="Toggle orthographic view angle to review letter return details"
            >
              {isPerspective3D ? '3D ORTHOGRAPHIC ON' : 'FRONT FLAT VIEW'}
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="mt-4 p-4.5 bg-slate-100 border border-slate-200/60 rounded-2xl text-[11px] text-slate-500 space-y-2 font-sans leading-relaxed">
            <span className="text-[10px] uppercase font-black tracking-wider text-slate-400 font-mono block">FABRICATOR SPECIFICATIONS</span>
            <div className="flex items-start gap-2 text-slate-650 text-xs font-semibold">
              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Pure Acrylic Facades:</strong> Equipped with premium cast Lucite® acrylic faces offering 93% light transmission.</span>
            </div>
            <div className="flex items-start gap-2 text-slate-650 text-xs font-semibold">
              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span><strong>Pre-Welded Spacers:</strong> Features integrated industrial-grade slide screw spacer tubes to float letters 1 Inch off building walls easily.</span>
            </div>
          </div>

        </div>

        {/* Right Column: Customizer Configurator Controls (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6" id="letters-settings-stage">
          
          {/* Section 1: Sign Text input alignment */}
          <div>
            <label className="text-xs font-black text-slate-800 uppercase tracking-widest font-mono flex items-center justify-between mb-2">
              <span>STEP 1: TYPE STOREFRONT LETTERING DETAILS</span>
              <span className="text-[10px] text-slate-400 font-bold">{text.replace(/\s/g, '').length} Characters</span>
            </label>
            <input
              type="text"
              className="w-full text-sm font-bold uppercase tracking-wider text-slate-800 bg-slate-50 border border-slate-200 px-4 py-3.5 rounded-xl focus:border-indigo-600 focus:bg-white outline-none transition"
              placeholder="START TYPING..."
              value={text}
              onChange={(e) => setText(e.target.value.toUpperCase().slice(0, 20))}
              id="channel-letters-text-input"
            />
          </div>

          {/* Section 1.5: Custom Kerning / Letter Spacing spacing */}
          <div className="bg-slate-50/60 p-4 border border-slate-150 rounded-2xl">
            <div className="flex items-center justify-between mb-1 text-xs font-black text-slate-850 font-mono uppercase">
              <span>STEP 1.5: LETTER SPACING (KERNING)</span>
              <span className="text-indigo-600 font-mono font-black">{letterSpacing} pixels</span>
            </div>
            <p className="text-[10px] text-slate-400 mb-3 font-medium leading-tight">Adjust the space gap between individual letters to balance architectural alignment:</p>
            
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold text-slate-400 font-mono">TIGHT</span>
              <input
                type="range"
                min="0"
                max="40"
                step="2"
                value={letterSpacing}
                onChange={(e) => setLetterSpacing(Number(e.target.value))}
                className="flex-grow accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                title="Adjust spacing"
              />
              <span className="text-[10px] font-bold text-slate-400 font-mono">WIDE</span>
            </div>
          </div>

          {/* Section 2: Height selections */}
          <div>
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-3">
              STEP 2: vertical LETTER HEIGHT
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {heights.map((h) => (
                <button
                  key={h}
                  onClick={() => setLetterHeight(h)}
                  className={`py-3.5 text-xs font-black rounded-xl border-2 transition ${letterHeight === h ? 'bg-slate-900 border-slate-900 text-white shadow-md' : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-500 font-bold'}`}
                  title={`Select layout height ${h} inches`}
                >
                  {h}"
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Fine Typography style Selection */}
          <div>
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2.5">
              STEP 3: SELECT LED-CURATED COMMERCIAL TYPOGRAPHY PROFILE
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {fonts.map((f) => (
                <button
                  key={f}
                  onClick={() => setFont(f)}
                  className={`p-3 border-2 rounded-xl text-center font-black text-xs transition truncate ${font === f ? 'bg-indigo-50/50 border-indigo-600 text-indigo-700 ring-1 ring-indigo-50' : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                  title={`Select typeface font ${f}`}
                  style={{ fontFamily: fontFamilies[f as keyof typeof fontFamilies] }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: Letter lighting Type */}
          <div>
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-3">
              STEP 4: ILLUMINATION LAYERING STYLE
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => setLetterType('face-lit')}
                className={`p-4 rounded-xl border-2 text-left transition ${letterType === 'face-lit' ? 'border-indigo-600 bg-slate-50/65 text-slate-900 ring-1 ring-indigo-50' : 'bg-white border-slate-205 text-slate-700 hover:bg-slate-50'}`}
                title="Select Face lit lettering"
              >
                <div className="text-xs font-extrabold flex items-center justify-between">
                  <span>Front Face-Lit</span>
                  {letterType === 'face-lit' && <span className="h-1.5 w-1.5 bg-indigo-600 rounded-full"></span>}
                </div>
                <p className="text-[10px] mt-1.5 text-slate-400 font-medium leading-relaxed">Direct forward illumination glow. Sharp visibility over extreme distances.</p>
              </button>

              <button
                onClick={() => setLetterType('halo-lit')}
                className={`p-4 rounded-xl border-2 text-left transition ${letterType === 'halo-lit' ? 'border-indigo-600 bg-slate-50/65 text-slate-900 ring-1 ring-indigo-50' : 'bg-white border-slate-205 text-slate-700 hover:bg-slate-50'}`}
                title="Select Halo lit lettering"
              >
                <div className="text-xs font-extrabold flex items-center justify-between">
                  <span>Classic Halo-Lit</span>
                  {letterType === 'halo-lit' && <span className="h-1.5 w-1.5 bg-indigo-600 rounded-full"></span>}
                </div>
                <p className="text-[10px] mt-1.5 text-slate-400 font-medium leading-relaxed">The letters bounce elegant light back onto the wall, forming visual silhouettes.</p>
              </button>

              <button
                onClick={() => setLetterType('face-and-halo')}
                className={`p-4 rounded-xl border-2 text-left transition ${letterType === 'face-and-halo' ? 'border-indigo-600 bg-slate-50/65 text-slate-900 ring-1 ring-indigo-50' : 'bg-white border-slate-205 text-slate-700 hover:bg-slate-50'}`}
                title="Select Face and Halo lit lettering"
              >
                <div className="text-xs font-extrabold flex items-center justify-between">
                  <span>Duotone Face & Halo</span>
                  {letterType === 'face-and-halo' && <span className="h-1.5 w-1.5 bg-indigo-600 rounded-full"></span>}
                </div>
                <p className="text-[10px] mt-1.5 text-slate-400 font-medium leading-relaxed">Both front faces and back halo shadows glow concurrently. Prestigious look.</p>
              </button>
            </div>
          </div>

          {/* Section 5: Face colors */}
          <div>
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2.5">
              STEP 5: ACRYLIC FAÇADE / TRANS-SILENT PANEL COLOR
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {faceColors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setFaceColor(color)}
                  className={`p-2.5 rounded-xl border-2 transition text-center flex flex-col items-center gap-1.5 ${faceColor.name === color.name ? 'border-indigo-600 bg-slate-50' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
                  title={`Select face plate color ${color.name}`}
                >
                  <span className="h-4.5 w-4.5 rounded-full border border-slate-200 shrink-0" style={{ backgroundColor: color.hex }} />
                  <span className="text-[9.5px] font-black text-slate-500 tracking-tight block truncate max-w-full font-mono">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 6: Return cans hardware depth / color choice */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2">
                STEP 6: METAL CAN RETURN FINISH
              </label>
              <select
                className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white outline-none transition cursor-pointer font-sans"
                value={returnColor}
                onChange={(e) => setReturnColor(e.target.value)}
                id="return-finish-selector"
              >
                {Object.keys(returnColorsMap).map((key) => (
                  <option key={key} value={key}>
                    {returnColorsMap[key as keyof typeof returnColorsMap].name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2">
                STEP 6.5: CASING RETURN EXTRUSION DEPTH
              </label>
              <select
                className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white outline-none transition cursor-pointer font-sans"
                value={returnDepth}
                onChange={(e) => setReturnDepth(e.target.value)}
                id="return-depth-selector"
              >
                <option value="2 Inches">2 Inches (Shallow sleek profile)</option>
                <option value="3 Inches">3 Inches (Architectural Standard)</option>
                <option value="5 Inches">5 Inches (Heavy Deep 3D Projection)</option>
              </select>
            </div>
          </div>

          {/* Section 7: Mounting setup */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-100">
            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2">
                STEP 7: ARCHITECTURAL WALL MOUNTING STRUCTURE
              </label>
              <select
                className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 p-3.5 rounded-xl focus:bg-white outline-none transition cursor-pointer font-sans"
                value={mountingStyle}
                onChange={(e) => setMountingStyle(e.target.value)}
                id="casing-mounting-selector"
              >
                <option value="Flush Stud Spacers">Flush Stud Spacers (Transparent floating spacer pins)</option>
                <option value="Heavy Duty Raceway Box">Metal Joint Raceway Structure (+ $140.00)</option>
                <option value="Acrylic Stand Rails">Acrylic Ledge Mounting Bars (Shelf placement)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest font-mono block mb-2">
                STEP 7.5: LOCAL CITY PERMITTING CONCIERGE ASSIST?
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setHasPermit(false)}
                  className={`flex-1 py-3.5 text-xs font-black rounded-xl border-2 transition ${!hasPermit ? 'bg-slate-900 border-slate-900 text-white shadow-sm' : 'bg-transparent text-slate-500 border-slate-200 hover:text-slate-900'}`}
                >
                  No Permitting / Inside Setup
                </button>
                <button
                  type="button"
                  onClick={() => setHasPermit(true)}
                  className={`flex-1 py-3.5 text-xs font-black rounded-xl border-2 transition ${hasPermit ? 'bg-slate-900 border-slate-900 text-white shadow-sm' : 'bg-transparent text-slate-500 border-slate-200 hover:text-slate-900'}`}
                >
                  Yes, Assist Permits
                </button>
              </div>
            </div>
          </div>

          {/* Complex Fabrication Contract Billing Summary */}
          <div className="bg-slate-950 text-white p-5 sm:p-6.5 rounded-2xl" id="letters-checkout-summary">
            
            {/* Real-time live billing matrix components */}
            <div className="flex flex-col gap-2 border-b border-slate-800 pb-4 mb-4 text-[10px] sm:text-xs font-mono text-slate-400 select-none">
              <div className="flex justify-between items-center">
                <span>3D Can Base Casing ({letterHeight}" vertical height)</span>
                <span className="font-bold text-white">
                  {text.replace(/\s/g, '').length} letters × ${(48 + (letterHeight - 10) * 8).toFixed(0)}.00
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Returns depth ({returnDepth}) & finish ({returnColor})</span>
                <span className="font-bold text-white">
                  +${((returnDepth === '5 Inches' ? 12 : returnDepth === '3 Inches' ? 5 : 0) + (returnColor !== 'Anodized Black Metal' ? 8 : 0)) * text.replace(/\s/g, '').length}.00
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Spacing premium (Kerning {letterSpacing}px)</span>
                <span className="font-bold text-white">
                  +${(letterSpacing > 25 ? 2 : 0) * text.replace(/\s/g, '').length}.00
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>LED Illumination layering ({letterType === 'face-and-halo' ? 'Duotone' : letterType === 'halo-lit' ? 'Halo-Lit' : 'Face-Lit'})</span>
                <span className="font-bold text-white">
                  +${(letterType === 'face-and-halo' ? 28 : letterType === 'halo-lit' ? 18 : 0) * text.replace(/\s/g, '').length}.00
                </span>
              </div>
              {mountingStyle.includes('Raceway') && (
                <div className="flex justify-between items-center">
                  <span>Structural Joint Raceway Enclosure Charge</span>
                  <span className="font-bold text-white">+$140.00</span>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="text-center sm:text-left select-none shrink-0">
                <span className="text-[9px] text-slate-455 font-mono font-black tracking-widest block uppercase">FABRICATION CONTRACT TOTAL</span>
                <span className="text-3xl font-black text-white tracking-tight font-mono text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-300">
                  ${price}.00 <span className="text-xs text-slate-400 font-sans font-medium">USD</span>
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddLetters}
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-9 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition hover:-translate-y-0.5 shadow-lg active:translate-y-0 cursor-pointer text-xs uppercase tracking-wide font-mono"
                id="add-letters-cart-btn"
              >
                <ShoppingBag className="h-4.5 w-4.5 shrink-0" />
                Add Lettering to Shopping Cart
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
