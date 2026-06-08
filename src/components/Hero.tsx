import React, { useState, useEffect } from 'react';
import { Award, ShieldCheck, Zap, HeartHandshake, Sparkles, ArrowRight, Layers, FileUp, Store, Power, Sun } from 'lucide-react';

interface HeroProps {
  onSelectTab: (tab: 'home' | 'builder' | 'channel-letters' | 'builder-lightbox' | 'upload' | 'browse') => void;
}

export default function Hero({ onSelectTab }: HeroProps) {
  const [activeSlideColor, setActiveSlideColor] = useState(0);
  const [isPowerOn, setIsPowerOn] = useState(true);
  const [brightness, setBrightness] = useState(1.0); // 1.0 = 100%, 0.6 = 60%, 0.2 = 20%
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const colors = [
    { 
      name: 'Pink Glow', 
      hex: '#ff3388', 
      shadow: 'rgba(255, 51, 136, 0.45)', 
      text: 'Boutique & Lounge',
      font: "'Alex Brush', cursive",
      size: "text-4xl sm:text-5xl md:text-6xl md:leading-tight font-normal",
      vibe: "Cozy Bedroom & Boutique Aesthetics"
    },
    { 
      name: 'Ice Blue Glow', 
      hex: '#33ccff', 
      shadow: 'rgba(51, 204, 255, 0.45)', 
      text: 'Brand Identity',
      font: "'Orbitron', sans-serif",
      size: "text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-widest uppercase leading-tight",
      vibe: "Futuristic Gaming & Corporate Signs"
    },
    { 
      name: 'Lemon Glow', 
      hex: '#ffdd22', 
      shadow: 'rgba(255, 221, 34, 0.45)', 
      text: 'Creative Space',
      font: "'Space Grotesk', sans-serif",
      size: "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight",
      vibe: "Minimalist Modern Artworks"
    },
    { 
      name: 'Purple Aurora', 
      hex: '#bb33ff', 
      shadow: 'rgba(187, 51, 255, 0.45)', 
      text: 'Handcrafted Art',
      font: "'Herr Von Muellerhoff', cursive",
      size: "text-5xl sm:text-6xl md:text-7xl font-normal leading-none",
      vibe: "Custom Calligraphy Masterpieces"
    }
  ];

  const getSlideIcon = (index: number) => {
    const iconColor = isPowerOn ? colors[index].hex : '#475569';
    const filterStyle = isPowerOn ? `drop-shadow(0 0 ${8 * brightness}px ${colors[index].hex}) drop-shadow(0 0 ${20 * brightness}px ${colors[index].shadow})` : 'none';
    const opacityStyle = isPowerOn ? 0.35 + 0.65 * brightness : 0.3;

    switch (index) {
      case 0:
        return (
          <svg key="pink" className="w-16 h-16 transition-all duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, color: iconColor, opacity: opacityStyle }}>
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            <path d="m19 3-1 2.5L15.5 6l2.5 1 1 2.5 1-2.5 2.5-1-2.5-1z" className={isPowerOn ? "text-pink-300" : "text-slate-600"} />
          </svg>
        );
      case 1:
        return (
          <svg key="blue" className="w-16 h-16 transition-all duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, color: iconColor, opacity: opacityStyle }}>
            <circle cx="12" cy="12" r="10" className="stroke-current opacity-20" />
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" className="fill-current opacity-15" />
          </svg>
        );
      case 2:
        return (
          <svg key="yellow" className="w-16 h-16 transition-all duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, color: iconColor, opacity: opacityStyle }}>
            <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .3 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
            <path d="M9 18h6" />
            <path d="M10 22h4" />
          </svg>
        );
      case 3:
      default:
        return (
          <svg key="purple" className="w-16 h-16 transition-all duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: filterStyle, color: iconColor, opacity: opacityStyle }}>
            <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z" className="fill-current opacity-15" />
            <path d="M5 20h14" />
          </svg>
        );
    }
  };

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setActiveSlideColor((prev) => (prev + 1) % colors.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlay, colors.length]);

  const features = [
    { icon: <ShieldCheck className="h-5 w-5 text-indigo-600" />, title: "UL Certified Quality", desc: "Rigorous standards for safe, shockproof building" },
    { icon: <Award className="h-5 w-5 text-indigo-600" />, title: "3-Year Gold Warranty", desc: "Covers glow, adapters, and frame integrity" },
    { icon: <Zap className="h-5 w-5 text-indigo-600" />, title: "Free Dimmer Included", desc: "Control brightness, speeds, and flash modes" },
    { icon: <HeartHandshake className="h-5 w-5 text-indigo-600" />, title: "Price Match Guarantee", desc: "Found it cheaper? We'll match it and give 10% off" }
  ];

  const categories = [
    {
      id: "neon-text",
      title: "LED Custom Neon Text",
      desc: "Type words, select from 15+ fonts, 10 neon colors & acrylic bounds.",
      badge: "Most Popular",
      action: () => onSelectTab('builder'),
      bgColor: 'hover:border-pink-500/30 hover:shadow-pink-500/5',
      accentColor: 'bg-pink-500',
      icon: <Sparkles className="h-6 w-6 text-pink-500 animate-pulse" />
    },
    {
      id: "channel-letters",
      title: "Commercial Channel Letters",
      desc: "Brushed metal and acrylic faces. Ideal for architectural & premium storefronts.",
      badge: "Industry Leader",
      action: () => onSelectTab('channel-letters'),
      bgColor: 'hover:border-indigo-500/30 hover:shadow-indigo-500/5',
      accentColor: 'bg-indigo-600',
      icon: <Layers className="h-6 w-6 text-indigo-600" />
    },
    {
      id: "lightbox",
      title: "Ultra-Thin Lightboxes",
      desc: "Daylight-bright LED blocks, double-sided, or vintage framing cabinets.",
      badge: "Storefront King",
      action: () => onSelectTab('builder-lightbox'),
      bgColor: 'hover:border-amber-500/30 hover:shadow-amber-500/5',
      accentColor: 'bg-amber-500',
      icon: <Store className="h-6 w-6 text-amber-500" />
    },
    {
      id: "upload",
      title: "Upload Custom SVG Logo",
      desc: "Have a design file or logo outline? Send it for a rapid 24h custom build mockup.",
      badge: "Free Proofs",
      action: () => onSelectTab('upload'),
      bgColor: 'hover:border-emerald-500/30 hover:shadow-emerald-500/5',
      accentColor: 'bg-emerald-500',
      icon: <FileUp className="h-6 w-6 text-emerald-500" />
    }
  ];

  return (
    <div className="relative bg-white pt-6 pb-16" id="welcome-hero-section">
      {/* Dynamic Glow Banner Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="hero-banner-frame">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white min-h-[520px] flex flex-col justify-between p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl relative transition-all duration-1000">
          
          {/* Faded Background elements and responsive auras for aesthetic mood */}
          <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top_right,rgba(129,140,248,0.08),transparent_50%)"></div>
          <div className="absolute inset-0 bg-wall-brick opacity-[0.02] pointer-events-none"></div>

          {/* Large dynamic gradient auras mirroring the active neon glow select */}
          <div 
            className="absolute -right-36 -top-36 w-[450px] h-[450px] rounded-full blur-[140px] pointer-events-none transition-all duration-1000"
            style={{ 
              backgroundColor: colors[activeSlideColor].hex,
              opacity: isPowerOn ? 0.25 * brightness : 0
            }}
          />
          <div 
            className="absolute -left-20 -bottom-20 w-[350px] h-[350px] rounded-full blur-[125px] pointer-events-none transition-all duration-1000"
            style={{ 
              backgroundColor: colors[activeSlideColor].hex,
              opacity: isPowerOn ? 0.1 * brightness : 0
            }}
          />

          {/* Top Header Tag Row */}
          <div className="z-10 flex items-center justify-between w-full mb-8">
            <span className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold flex items-center gap-2 select-none">
              <span className={`h-2 w-2 rounded-full ${isPowerOn ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}></span>
              Ultra-Thin LED Engineering
            </span>
            <span className="hidden sm:inline-flex text-[10px] text-indigo-400 font-bold tracking-widest bg-slate-900 border border-indigo-500/20 px-3.5 py-1.5 font-mono rounded-full">
              ✨ DESIGN CORE ATTACHED
            </span>
          </div>

          {/* Split Multi-Column Grid Interface */}
          <div className="z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full flex-1">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col justify-center h-full space-y-6">
              <div className="flex flex-col space-y-2">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6.5xl font-extrabold tracking-tight leading-tight select-none" id="hero-core-h1">
                  ENLIGHTEN YOUR <br />
                </h1>
                
                {/* Responsive Simulated Neon Tube Text Row */}
                <div className="min-h-[90px] sm:min-h-[115px] md:min-h-[145px] flex items-center py-2" id="hero-dynamic-text-container">
                  <span 
                    className={`transition-all duration-700 select-none cursor-default inline-block select-none ${colors[activeSlideColor].size}`}
                    style={{ 
                      fontFamily: colors[activeSlideColor].font,
                      color: isPowerOn ? colors[activeSlideColor].hex : '#334155',
                      textShadow: isPowerOn 
                        ? `0 0 ${8 * brightness}px ${colors[activeSlideColor].hex},
                           0 0 ${18 * brightness}px ${colors[activeSlideColor].hex},
                           0 0 ${35 * brightness}px ${colors[activeSlideColor].shadow}`
                        : 'none',
                    }}
                  >
                    {colors[activeSlideColor].text}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-400 max-w-lg leading-relaxed">
                Design breathtaking custom neon signs, dimensional channel letters, and ultra-bright storefront lightboxes. Powered by safe, premium shatterproof, cold-to-touch LED technology.
              </p>

              {/* Dynamic Vibe Status Indicators */}
              <div className="flex items-center gap-2 select-none min-h-[30px]" id="hero-vibe-pill-row">
                <span 
                  className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1.5 rounded-md transition-all duration-500"
                  style={{
                    color: isPowerOn ? colors[activeSlideColor].hex : '#64748b',
                    backgroundColor: isPowerOn ? `${colors[activeSlideColor].hex}15` : '#1e293b',
                    border: `1px solid ${isPowerOn ? `${colors[activeSlideColor].hex}30` : '#334155'}`
                  }}
                >
                  Vibe: {colors[activeSlideColor].vibe}
                </span>
                {!isPowerOn && (
                  <span className="text-[10px] font-mono tracking-wider text-slate-500 bg-slate-900/80 border border-slate-800 px-2.5 py-1.5 rounded-md animate-pulse">
                    🔌 Standby Mode
                  </span>
                )}
                {isPowerOn && brightness < 1.0 && (
                  <span className="text-[10px] font-mono tracking-wider text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1.5 rounded-md">
                    Dimmed to {Math.round(brightness * 100)}%
                  </span>
                )}
              </div>

              {/* Prompt Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => onSelectTab('builder')}
                  className="bg-white hover:bg-slate-50 text-slate-950 font-extrabold px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2.5 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  Start Designing Your Own
                  <ArrowRight className="h-4 w-4 text-pink-500 animate-pulse" />
                </button>
                <button
                  onClick={() => onSelectTab('browse')}
                  className="bg-slate-900 hover:bg-slate-850 text-white font-semibold px-6 py-4 rounded-xl inline-flex items-center justify-center border border-slate-800 transition cursor-pointer"
                >
                  Browse Ready-Made Styles
                </button>
              </div>
            </div>

            {/* Right Interactive Mockup Column */}
            <div className="lg:col-span-5 flex items-center justify-center w-full h-full pb-4 lg:pb-0">
              
              {/* Beautiful dark wall mockup box */}
              <div className="relative w-full max-w-[370px] h-[340px] bg-slate-950/95 rounded-3xl border border-slate-800/80 flex flex-col items-center justify-center shadow-3xl overflow-hidden group/wall">
                
                {/* Metallic suspension support chains holding the board */}
                <div className="absolute top-0 left-1/4 w-[1px] h-12 bg-slate-700/60 shadow-[0_0_2px_black]" />
                <div className="absolute top-0 right-1/4 w-[1px] h-12 bg-slate-700/60 shadow-[0_0_2px_black]" />
                
                {/* High quality clean concrete brick-wall matrix background preset */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                  backgroundImage: `
                    linear-gradient(90deg, transparent 50%, #475569 50%),
                    linear-gradient(#475569 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 18px',
                  backgroundPosition: '0 0, 0 0'
                }}></div>

                {/* Indirect ambient light throwing onto the bricks behind */}
                <div 
                  className="absolute w-44 h-44 rounded-full blur-[45px] transition-all duration-1000 pointer-events-none"
                  style={{ 
                    backgroundColor: colors[activeSlideColor].hex,
                    opacity: isPowerOn ? 0.35 * brightness : 0
                  }}
                />

                {/* Pure Acrylic protective pane framing */}
                <div 
                  onClick={() => {
                    onSelectTab('builder');
                    setIsAutoPlay(false);
                  }}
                  className="z-10 w-[84%] h-[240px] border border-white/20 bg-white/[0.04] backdrop-blur-[1.5px] rounded-2xl p-6 flex flex-col items-center justify-between relative shadow-[inset_0_1.5px_1.5px_rgba(255,255,255,0.15)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-500 cursor-pointer group/sign"
                  title="Configure in interactive studio editor"
                >
                  {/* Glowing core standoff pegs (screws) in 4 corners */}
                  <div className="absolute top-2.5 left-2.5 w-2 h-2 rounded-full bg-slate-500 border border-slate-600/50 shadow-sm" />
                  <div className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-slate-500 border border-slate-600/50 shadow-sm" />
                  <div className="absolute bottom-2.5 left-2.5 w-2 h-2 rounded-full bg-slate-500 border border-slate-600/50 shadow-sm" />
                  <div className="absolute bottom-2.5 right-2.5 w-2 h-2 rounded-full bg-slate-500 border border-slate-600/50 shadow-sm" />

                  {/* Wire harness connecting the electronics */}
                  <div className="absolute bottom-0 right-1/3 w-[1.5px] h-4 bg-slate-900/90" />

                  {/* Live Reactive High-Volt Symbol */}
                  <div className="flex-1 flex items-center justify-center my-auto transition-transform duration-700 ease-out group-hover/sign:rotate-[1deg] group-hover/sign:scale-110">
                    {getSlideIcon(activeSlideColor)}
                  </div>

                  {/* Glowing letter label */}
                  <span 
                    className="text-center font-mono font-extrabold tracking-widest text-[10px] uppercase transition-all duration-1000 px-3 py-1.5 rounded-lg border leading-tight"
                    style={{
                      color: isPowerOn ? colors[activeSlideColor].hex : '#475569',
                      borderColor: isPowerOn ? `${colors[activeSlideColor].hex}25` : '#334155',
                      textShadow: isPowerOn ? `0 0 ${8 * brightness}px ${colors[activeSlideColor].hex}, 0 0 ${16 * brightness}px ${colors[activeSlideColor].hex}60` : 'none',
                      boxShadow: isPowerOn ? `inset 0 0 8px ${colors[activeSlideColor].hex}15` : 'none',
                      backgroundColor: 'rgba(15, 23, 42, 0.5)'
                    }}
                  >
                    {colors[activeSlideColor].text}
                  </span>
                </div>

                {/* Real Wireless Dimmer Remote Element */}
                <div className="absolute right-3.5 bottom-3.5 z-20 w-[140px] bg-slate-900/95 border border-slate-800 rounded-2xl p-3 shadow-2xl flex flex-col gap-2.5 backdrop-blur-md select-none hover:border-slate-700 transition-all duration-500 font-sans" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5">
                    <span className="text-[8px] font-mono font-extrabold tracking-widest text-slate-400">RF REMOTE</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPowerOn(!isPowerOn);
                        setIsAutoPlay(false); // Pause slideshow when customized
                      }}
                      className={`p-1 rounded-full text-white transition-all active:scale-90 cursor-pointer ${isPowerOn ? 'bg-[#ff3366] shadow-[0_0_8px_rgba(255,51,102,0.6)]' : 'bg-slate-800 text-slate-500'}`}
                      title="Toggle Power"
                    >
                      <Power className="h-2.5 w-2.5" />
                    </button>
                  </div>

                  {/* Dimmer Presets Row */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[7px] font-mono text-slate-400 uppercase">
                      <span className="flex items-center gap-0.5">
                        <Sun className="h-2.5 w-2.5 text-indigo-400 shrink-0" />
                        DIMMER
                      </span>
                    </div>
                    <div className="flex gap-1 justify-between">
                      {[0.2, 0.6, 1.0].map((b) => (
                        <button
                          key={b}
                          onClick={(e) => {
                            e.stopPropagation();
                            setBrightness(b);
                            setIsPowerOn(true);
                            setIsAutoPlay(false);
                          }}
                          className={`flex-1 text-[8px] font-mono py-1 rounded transition-all active:scale-95 cursor-pointer ${brightness === b && isPowerOn ? 'bg-indigo-600/90 text-white border border-indigo-400/30' : 'bg-slate-950 text-slate-400 border border-slate-800 hover:border-slate-700'}`}
                        >
                          {Math.round(b * 100)}%
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Slideshow button */}
                  <div className="flex items-center justify-between text-[8px] border-t border-slate-800/80 pt-1.5">
                    <span className="font-mono text-slate-400 font-bold">SLIDESHOW</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsAutoPlay(!isAutoPlay);
                      }}
                      className={`px-1.5 py-0.5 rounded font-mono font-bold text-[8px] uppercase transition-all cursor-pointer ${isAutoPlay ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/20 animate-pulse' : 'bg-slate-950 text-slate-500 border border-slate-800 hover:border-slate-700'}`}
                    >
                      {isAutoPlay ? 'PLAY' : 'PAUS'}
                    </button>
                  </div>
                </div>

                {/* Corner guide notice badge */}
                <div className="absolute bottom-3 left-3 text-[9px] font-mono tracking-wider text-slate-500 uppercase select-none pointer-events-none group-hover/wall:text-slate-300 transition-colors duration-300">
                  ⚡ 3D LIVE PREVIEW MODULE
                </div>

              </div>
            </div>

          </div>

          {/* Bottom Bar: Indicators & Dynamic Note details */}
          <div className="z-10 flex flex-col sm:flex-row items-center justify-between w-full border-t border-slate-800/60 pt-6 mt-4 gap-4">
            
            {/* Dynamic Slider controls */}
            <div className="flex gap-3 items-center">
              {colors.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => {
                    setActiveSlideColor(i);
                    setIsAutoPlay(false); // Pause auto slide when user interacts
                  }}
                  className="h-1.5 rounded-full transition-all duration-500 focus:outline-none cursor-pointer"
                  style={{
                    width: activeSlideColor === i ? '44px' : '10px',
                    backgroundColor: activeSlideColor === i ? c.hex : '#334155',
                    boxShadow: activeSlideColor === i ? `0 0 10px ${c.hex}` : 'none'
                  }}
                  title={c.name}
                />
              ))}
            </div>

            <span className="text-[10px] text-slate-400 font-mono tracking-wide bg-slate-900 border border-slate-800 px-3 py-1 rounded">
              👉 Click visual sign preview to open design config lab
            </span>

          </div>

        </div>
      </div>

      {/* Commercial/Home badges benefits banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12" id="trust-benefits-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-50 border border-slate-100/80 rounded-2xl p-6 sm:p-8 shrink-0">
          {features.map((f, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="p-2 bg-indigo-50 rounded-xl shrink-0">
                {f.icon}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">{f.title}</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Client Grid logo list */}
      <div className="max-w-7xl mx-auto px-4 mt-12 text-center" id="brand-trust-section">
        <span className="text-[10px] tracking-widest font-bold uppercase text-slate-400 font-mono">TRUSTED BY WORLD CLASS COMPANIES</span>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 mt-6 opacity-45 px-4 font-black text-slate-600 text-sm tracking-wider select-none font-mono">
          <span>AMAZON</span>
          <span>DELTA AIR</span>
          <span>GOOGLE</span>
          <span>AIRBNB</span>
          <span>MICROSOFT</span>
          <span>RED BULL</span>
        </div>
      </div>

      {/* WHAT WILL YOU CREATE - Bento Blocks section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16" id="bento-creator-grid">
        <div className="text-center max-w-2xl mx-auto">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold tracking-widest uppercase rounded-full">Interactive Suites</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-3">What Will You Create?</h2>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            Select a tailored configurator below or schedule a call with our 3D CAD design renderers. Turn any text, brand logo, or drawing into high-class structural light.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={cat.action}
              className={`p-6 bg-white border border-slate-100 rounded-2xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between min-h-[220px] ${cat.bgColor} group`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="p-3 bg-slate-50 group-hover:bg-indigo-50 rounded-xl transition inline-block">
                    {cat.icon}
                  </div>
                  <span className="text-[9px] bg-slate-50 font-bold text-slate-400 border border-slate-100 px-2 py-0.5 rounded-full font-mono">
                    {cat.badge}
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-800 tracking-tight mt-5 group-hover:text-indigo-600 transition">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  {cat.desc}
                </p>
              </div>

              <div className="flex items-center gap-1 text-[11px] font-bold text-slate-400 group-hover:text-indigo-600 transition-colors mt-4">
                Launch Customizer
                <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
