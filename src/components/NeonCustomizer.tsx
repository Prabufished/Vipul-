import React, { useState, useEffect } from 'react';
import { Sparkles, Eye, Plus, ShoppingBag, EyeOff, ClipboardCheck, ChevronRight, Sun, Moon } from 'lucide-react';
import { FONTS, COLORS, SIZES, BACKBOARD_TYPES, BACKBOARD_COLORS, MOUNTINGS } from '../data/products';
import { CustomSign } from '../types';

interface NeonCustomizerProps {
  onAddToCart: (customSign: CustomSign) => void;
}

export default function NeonCustomizer({ onAddToCart }: NeonCustomizerProps) {
  // Configurator states
  const [text, setText] = useState('Glow Your Way');
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [selectedSize, setSelectedSize] = useState(SIZES[1]); // Medium default
  const [selectedColor, setSelectedColor] = useState(COLORS[0]); // Cotton Pink default
  const [backingType, setBackingType] = useState(BACKBOARD_TYPES[0]);
  const [backingColor, setBackingColor] = useState(BACKBOARD_COLORS[0]);
  const [mounting, setMounting] = useState(MOUNTINGS[0]);
  const [dimmerFree, setDimmerFree] = useState(true);
  const [placement, setPlacement] = useState<'Indoor' | 'Outdoor'>('Indoor');
  const [plugType, setPlugType] = useState('US');
  const [customNotes, setCustomNotes] = useState('');

  // Wallpaper texture state
  const [wallpaper, setWallpaper] = useState<'brick' | 'concrete' | 'wood' | 'minimal'>('brick');
  const [isNight, setIsNight] = useState(true);

  // Interactive Live Price Calculation
  const [price, setPrice] = useState(289);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    // Math logic for custom pricing
    let base = selectedSize.basePrice;
    
    // Surcharge for extra letters to stay authentic to real custom neon builders
    const alphaCount = text.replace(/[^a-zA-Z0-9]/g, '').length;
    let letterSurcharge = 0;
    if (alphaCount > 12) {
      letterSurcharge = (alphaCount - 12) * 8; // $8 additional per character past 12 letters
    }

    // Backdrop type additions
    const backingPrice = backingType.price;

    // Mounting additions
    const mountingPrice = mounting.price;

    // Outdoor IP rating waterproofing surcharge
    const locationPrice = placement === 'Outdoor' ? 49 : 0;

    const total = base + letterSurcharge + backingPrice + mountingPrice + locationPrice;
    setPrice(total);
  }, [text, selectedSize, selectedColor, backingType, mounting, placement]);

  const handleAddSelection = () => {
    const customObj: CustomSign = {
      type: 'neon-text',
      text: text || 'Glow On',
      font: selectedFont.name,
      size: `${selectedSize.label} (Width: ${selectedSize.width})`,
      sizeCode: selectedSize.code,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      colorGlowHex: selectedColor.glow,
      backingType: backingType.label,
      backingColor: backingColor.label,
      mounting: mounting.label,
      dimmerRemote: dimmerFree,
      placement: placement,
      plugType: plugType,
      customNotes: customNotes ? `${customNotes} (Preview background: ${wallpaper}, light setting: ${isNight ? 'Night' : 'Day'})` : `(Preview background: ${wallpaper}, light setting: ${isNight ? 'Night' : 'Day'})`,
      price: price
    };

    onAddToCart(customObj);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3550);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="neon-customizer-root">
      
      {/* Alert banner for checkout updates */}
      {showAlert && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce-short">
          <div className="bg-emerald-500 h-6 w-6 rounded-full flex items-center justify-center font-bold text-xs text-slate-900">✓</div>
          <div>
            <h5 className="text-xs font-bold font-mono">Custom Sign Added to Shopping Cart!</h5>
            <p className="text-[10px] text-slate-400 mt-0.5">Proceed to check out anytime.</p>
          </div>
        </div>
      )}

      {/* Main Title Banner */}
      <div className="mb-8" id="customizer-intro-header">
        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest font-mono">STEP-BY-STEP DESIGN STUDIO</span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">Design Your Perfect Custom Neon Sign</h1>
        <p className="text-xs text-slate-550 mt-2 max-w-2xl leading-relaxed">
          Create premium hand-soldered, noise-free LED neon signs. Type your text, select handpicked neon-curated calligraphy fonts, adjust backings, and watch your design glow instantly.
        </p>
      </div>

      {/* Interactive split workspace screen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Side: Real-time visual custom neon preview canvas (5 columns) */}
        <div className="lg:col-span-5 lg:sticky lg:top-36 bg-slate-100 p-3 sm:p-5 rounded-3xl border border-slate-200" id="preview-stage-col">
          
          {/* Background selector tabs inside canvas */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 px-1">
            <span className="text-xs font-bold text-slate-650 font-mono flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-indigo-500" />
              Live Wall Preview
            </span>
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
              <div className="flex items-center gap-0.5 bg-slate-200/60 p-0.5 rounded-lg border border-slate-250/20 shadow-inner">
                <button 
                  onClick={() => setWallpaper('brick')}
                  className={`px-2.5 py-1.5 rounded-md text-[9.5px] transition-all duration-200 font-bold cursor-pointer active:scale-95 ${
                    wallpaper === 'brick' 
                      ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/50' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
                  }`}
                  title="Switch to Vintage Red Brick"
                >
                  🧱 Brick
                </button>
                <button 
                  onClick={() => setWallpaper('concrete')}
                  className={`px-2.5 py-1.5 rounded-md text-[9.5px] transition-all duration-200 font-bold cursor-pointer active:scale-95 ${
                    wallpaper === 'concrete' 
                      ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/50' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
                  }`}
                  title="Switch to Industrial Concrete"
                >
                  🩶 Concrete
                </button>
                <button 
                  onClick={() => setWallpaper('wood')}
                  className={`px-2.5 py-1.5 rounded-md text-[9.5px] transition-all duration-200 font-bold cursor-pointer active:scale-95 ${
                    wallpaper === 'wood' 
                      ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/50' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
                  }`}
                  title="Switch to Charcoal Slatted Wood"
                >
                  🪵 Wood
                </button>
                <button 
                  onClick={() => setWallpaper('minimal')}
                  className={`px-2.5 py-1.5 rounded-md text-[9.5px] transition-all duration-200 font-bold cursor-pointer active:scale-95 ${
                    wallpaper === 'minimal' 
                      ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/50' 
                      : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
                  }`}
                  title="Switch to Soft Off-White Studio"
                >
                  🏠 Studio
                </button>
              </div>

              {/* Day / Night Mode Button */}
              <button
                type="button"
                onClick={() => setIsNight(!isNight)}
                className={`py-1 px-2 rounded-lg border flex items-center gap-1.5 text-[9.5px] font-extrabold transition-all cursor-pointer ${
                  isNight 
                    ? 'bg-slate-950 text-indigo-300 border-slate-900' 
                    : 'bg-white text-amber-600 border-slate-200 hover:bg-slate-50'
                }`}
                title="Toggle Ambient Lighting to preview glows"
              >
                {isNight ? (
                  <>
                    <Moon className="h-3 w-3 fill-current text-indigo-400" />
                    Night
                  </>
                ) : (
                  <>
                    <Sun className="h-3 w-3 text-amber-500" />
                    Daylight
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Core Glow Canvas Screen */}
          <div 
            className="w-full min-h-[380px] sm:min-h-[460px] rounded-2xl flex flex-col items-center justify-center p-6 relative overflow-hidden transition-all duration-500 select-none bg-cover bg-center"
            style={{
              backgroundImage: `url(${
                wallpaper === 'brick' ? 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800' :
                wallpaper === 'concrete' ? 'https://images.unsplash.com/photo-1531685222403-f928502d2b30?auto=format&fit=crop&q=80&w=800' :
                wallpaper === 'wood' ? 'https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&q=80&w=800' :
                'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800'
              })`,
            }}
            id="glowing-canvas-box"
          >
            {/* Day / Night ambient lighting gradient tint layer overlay */}
            <div 
              className="absolute inset-0 transition-opacity duration-700 pointer-events-none z-0"
              style={{
                backgroundColor: '#090d16',
                opacity: isNight ? 0.8 : 0.15
              }}
            />

            {/* Dimensions overlay tags */}
            <div className="absolute top-4 left-4 bg-white/95 border border-slate-200 shadow-md rounded-xl px-3.5 py-2 font-mono text-[10px] leading-relaxed text-slate-650 z-10">
              <div className="font-bold text-slate-800 flex items-center gap-1.5 mb-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
                Estimated Dimensions
              </div>
              <div>Width: <span className="font-bold text-slate-900">{selectedSize.width}</span></div>
              <div>Height: <span className="font-bold text-slate-900">{selectedSize.height}</span></div>
            </div>

            {/* Scale visual reference (dummy couch or outline to gauge actual size) */}
            <div className="absolute bottom-4 right-4 bg-slate-950/50 text-[9px] px-2.5 py-1 rounded-md font-mono text-white/90 z-10 select-none border border-white/5 shadow-xs">
              Reference: Office / Living Space View
            </div>

            {/* Backboard Visual Wrapper - renders translucent backing shape */}
            <div 
              className={`p-6 text-center transition-all duration-300 flex items-center justify-center select-none relative z-10 ${
                backingType.id === 'whole-board' ? `${isNight ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'} border-2 rounded-xl shadow-md min-w-[80%] min-h-[140px]` :
                backingType.id === 'acrylic-box' ? `${isNight ? 'bg-white/5 border-white/15' : 'bg-black/5 border-black/15'} border-4 shadow-inner rounded-md min-w-[85%] min-h-[180px]` :
                backingType.id === 'acrylic-stand' ? `${isNight ? 'bg-white/10 border-white/20' : 'bg-black/10 border-black/20'} border-b-8 rounded-t-lg min-w-[70%] min-h-[120px]` :
                'border-none' // Cut-To-Shape (Default invisible profile)
              }`}
              id="backboard-preview-shape"
            >
              <h2
                className="leading-snug text-center select-none break-all max-w-full animate-neon-flicker"
                style={{
                  fontFamily: selectedFont.family,
                  fontSize: `${(selectedFont.scale * (selectedSize.code === 'S' ? 2.5 : selectedSize.code === 'M' ? 3.4 : selectedSize.code === 'L' ? 4.2 : selectedSize.code === 'XL' ? 5.0 : 5.8))}rem`,
                  fontWeight: selectedFont.weight as any,
                  fontStyle: selectedFont.family.includes('Playfair') ? 'italic' : 'normal',
                  color: '#ffffff',
                  textShadow: isNight
                    ? `0 0 7px #fff, 0 0 15px ${selectedColor.hex}, 0 0 28px ${selectedColor.glow}, 0 0 45px ${selectedColor.glow}, 0 0 65px ${selectedColor.glow}, 0 0 95px ${selectedColor.glow}`
                    : `0 0 3px #fff, 0 0 8px ${selectedColor.hex}, 0 0 15px ${selectedColor.glow}`,
                  lineHeight: '1.2'
                }}
                id="preview-rendered-neon-text"
              >
                {text || 'Glow On'}
              </h2>
            </div>
          </div>

          {/* Prompt warning about dimensions */}
          <div className="mt-4 p-4 bg-slate-50 border border-slate-200/60 rounded-xl text-[10px] text-slate-500 leading-relaxed font-sans flex items-start gap-2.5">
            <span className="font-extrabold text-slate-700 font-mono text-base -mt-1 shrink-0">!</span>
            <span>
              <strong>Craftsman Quality:</strong> Sizing outlines vary slightly based on typography letter splits. Our technical drafting staff will furnish a comprehensive 3D CAD schematic scale blueprint to you via Email/Whatsapp for approvals prior to manufacturing execution.
            </span>
          </div>

        </div>

        {/* Right Side: Step-by-Step Settings Control Panel (7 columns) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-8" id="settings-stage-col">
          
          {/* Step 1: Text inputs */}
          <div className="border-b border-slate-100 pb-6">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center justify-between mb-2">
              <span>Step 1: Write Your Custom Neon Sign Text</span>
              <span className="text-[10px] font-mono text-slate-400 capitalize bg-slate-50 px-2 py-0.5 rounded-sm border border-slate-100">
                {text.length} chars
              </span>
            </label>
            <input
              type="text"
              className="w-full text-base font-medium text-slate-800 bg-slate-50 border border-slate-200 px-4.5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition"
              placeholder="e.g., Chill Vibes, Coffee Shop..."
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, 40))}
              id="customizer-text-input"
            />
          </div>

          {/* Step 2: Font selection */}
          <div className="border-b border-slate-100 pb-6">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-3">
              Step 2: Choose Your Typography Font Aesthetic
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" id="fonts-selection-grid">
              {FONTS.map((font) => (
                <button
                  key={font.id}
                  onClick={() => setSelectedFont(font)}
                  className={`p-3.5 rounded-xl border text-left transition relative flex flex-col items-center justify-center min-h-[75px] ${
                    selectedFont.id === font.id 
                      ? 'bg-indigo-50/50 border-indigo-600 ring-2 ring-indigo-500/10' 
                      : 'bg-white border-slate-200/80 hover:bg-slate-50'
                  }`}
                  title={`Select font ${font.name}`}
                >
                  <span className="text-[9px] text-slate-400 uppercase font-mono absolute top-1.5 left-2 font-semibold">
                    {font.name}
                  </span>
                  <span 
                    className="text-sm text-slate-800 tracking-wide inline-block mt-3 truncate max-w-full text-center"
                    style={{ fontFamily: font.family, fontStyle: font.family.includes('Playfair') ? 'italic' : 'normal' }}
                  >
                    {text.slice(0, 10) || 'Glow'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Size breakdown selection */}
          <div className="border-b border-slate-100 pb-6">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-3">
              Step 3: Choose Neon Scale Dimensions
            </label>
            <div className="flex flex-col gap-2.5" id="sizes-selection-grid">
              {SIZES.map((size) => (
                <button
                  key={size.code}
                  onClick={() => setSelectedSize(size)}
                  className={`p-4 rounded-xl border flex items-center justify-between transition text-left ${
                    selectedSize.code === size.code
                      ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                      : 'bg-white border-slate-200/80 hover:bg-slate-50 text-slate-800'
                  }`}
                  title={`Select size ${size.label}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`h-7 w-7 rounded-lg font-bold text-xs flex items-center justify-center font-mono ${selectedSize.code === size.code ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600'}`}>
                      {size.code}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold">{size.label}</h4>
                      <p className={`text-[10px] mt-0.5 font-mono ${selectedSize.code === size.code ? 'text-slate-300' : 'text-slate-400'}`}>
                        W: {size.width} × H: {size.height}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-mono font-bold ${selectedSize.code === size.code ? 'text-indigo-400' : 'text-slate-700'}`}>
                    ${size.basePrice}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Color Picker Selection */}
          <div className="border-b border-slate-100 pb-6">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-3">
              Step 4: Choose Your LED Neon Glow Color
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3" id="color-select-grid">
              {COLORS.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`p-3 rounded-xl border transition flex flex-col items-center justify-center gap-2 ${
                    selectedColor.name === color.name
                      ? 'bg-slate-50 border-indigo-600 shadow-xs'
                      : 'bg-white border-slate-200/80 hover:bg-slate-50'
                  }`}
                  title={`Select color ${color.name}`}
                >
                  {/* Visual LED core dot placeholder */}
                  <span 
                    className="h-5 w-5 rounded-full border border-white/20 transition-transform duration-300 transform scale-110"
                    style={{ 
                      backgroundColor: color.hex,
                      boxShadow: `0 0 10px ${color.glow}`
                    }}
                  />
                  <span className="text-[9px] font-bold text-center text-slate-600 font-mono tracking-tight leading-none truncate max-w-full">
                    {color.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 5: Backboard options */}
          <div className="border-b border-slate-100 pb-6">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-3">
              Step 5: Select Acrylic Support Backing
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="backing-types-select">
              {BACKBOARD_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setBackingType(type)}
                  className={`p-4 rounded-xl border transition text-left flex flex-col justify-between min-h-[90px] ${
                    backingType.id === type.id
                      ? 'bg-indigo-50/50 border-indigo-600 ring-2 ring-indigo-500/10 shadow-xs'
                      : 'bg-white border-slate-200/80 hover:bg-slate-50'
                  }`}
                  title={`Select backing ${type.label}`}
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">{type.label}</h4>
                    <p className="text-[10px] text-slate-400 mt-1 leading-snug">{type.desc}</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-indigo-600 mt-2">
                    {type.price === 0 ? 'Free (Included)' : `+$${type.price}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 6: Backboard Color selection or Mountings split */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                Step 6: Acrylic Board Tint
              </label>
              <select
                className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                value={backingColor.id}
                onChange={(e) => {
                  const match = BACKBOARD_COLORS.find(c => c.id === e.target.value);
                  if (match) setBackingColor(match);
                }}
                id="backing-color-select"
              >
                {BACKBOARD_COLORS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                Step 7: Mounting Mechanism
              </label>
              <select
                className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
                value={mounting.id}
                onChange={(e) => {
                  const match = MOUNTINGS.find(m => m.id === e.target.value);
                  if (match) setMounting(match);
                }}
                id="mounting-select"
              >
                {MOUNTINGS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} {m.price > 0 ? `(+$${m.price})` : '(Included)'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Step 8: Indoor/Outdoor options + dimmer toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-3">
                Step 8: Installation Environment
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setPlacement('Indoor')}
                  className={`flex-1 py-3 text-xs font-bold rounded-xl border transition ${placement === 'Indoor' ? 'bg-slate-900 border-slate-900 text-white shadow-xs' : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                  title="Select Indoor environment"
                >
                  Indoor Use
                </button>
                <button
                  onClick={() => setPlacement('Outdoor')}
                  className={`flex-1 py-3 text-xs font-bold rounded-xl border transition ${placement === 'Outdoor' ? 'bg-slate-900 border-slate-900 text-white shadow-xs' : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                  title="Select Outdoor environment"
                >
                  Outdoor UV (+$49)
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-3">
                Step 9: Power Plug Standard
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['US', 'UK', 'EU', 'AU'].map((plug) => (
                  <button
                    key={plug}
                    onClick={() => setPlugType(plug)}
                    className={`py-3 text-xs font-bold rounded-xl border transition ${plugType === plug ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs' : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'}`}
                    title={`Select ${plug} style power plug`}
                  >
                    {plug}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Custom drawing note inputs */}
          <div>
            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
              Any special requests or structural dimensions info? (Optional)
            </label>
            <textarea
              className="w-full text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              rows={2}
              placeholder="e.g., Font outline offset, custom adapter wire length, or dual text lines split..."
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              id="special-requests-textbox"
            />
          </div>

          {/* Summary Breakdown & pricing display */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5" id="pricing-calculatorbox">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
              <ClipboardCheck className="h-4 w-4 text-emerald-600" />
              Itemized Pricing Recalculation
            </h4>
            
            <div className="flex flex-col gap-2 border-b border-dashed border-slate-200 pb-3 text-xs font-mono text-slate-500">
              <div className="flex justify-between">
                <span>{selectedSize.label} LED Sign</span>
                <span className="font-bold text-slate-800">${selectedSize.basePrice}</span>
              </div>
              <div className="flex justify-between">
                <span>Extra Character Count Surcharge ({text.replace(/[^a-zA-Z0-9]/g, '').length} chars)</span>
                <span className="font-bold text-slate-800">
                  {text.replace(/[^a-zA-Z0-9]/g, '').length > 12 ? `+$${(text.replace(/[^a-zA-Z0-9]/g, '').length - 12) * 8}` : '$0'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Backing: {backingType.label}</span>
                <span className="font-bold text-slate-800">{backingType.price === 0 ? '$0' : `+$${backingType.price}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Mounting: {mounting.label}</span>
                <span className="font-bold text-slate-800">{mounting.price === 0 ? '$0' : `+$${mounting.price}`}</span>
              </div>
              <div className="flex justify-between text-pink-600 font-bold">
                <span>Wireless Dimmer Remote Controller Add-on</span>
                <span className="line-through text-slate-400 font-medium mr-2">$29</span>
                <span>FREE promo</span>
              </div>
              {placement === 'Outdoor' && (
                <div className="flex justify-between text-indigo-600">
                  <span>Outdoor IP67 Waterproofing Sealing</span>
                  <span>+$49</span>
                </div>
              )}
            </div>

            {/* Total display & Add to Cart Action */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 select-none">
              <div className="text-center sm:text-left">
                <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">ESTIMATED PRICE</span>
                <span className="text-3xl font-black text-slate-900 tracking-tight font-mono">
                  ${price}.00 <span className="text-xs text-slate-400 font-medium">USD</span>
                </span>
              </div>

              <button
                onClick={handleAddSelection}
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4.5 rounded-xl inline-flex items-center justify-center gap-2 transition hover:-translate-y-0.5 shadow-md active:translate-y-0 cursor-pointer"
                id="add-custom-sign-cart-btn"
              >
                <ShoppingBag className="h-4.5 w-4.5" />
                Add Customized Sign To Cart
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
