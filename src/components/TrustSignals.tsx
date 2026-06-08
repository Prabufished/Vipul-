import React from 'react';
import { ShieldCheck, Truck, Award, RotateCcw } from 'lucide-react';

interface TrustSignalsProps {
  layout?: 'row' | 'grid' | 'stack';
  className?: string;
}

export default function TrustSignals({ layout = 'grid', className = '' }: TrustSignalsProps) {
  const signals = [
    {
      icon: ShieldCheck,
      title: 'Secure Payment',
      desc: '256-Bit SSL Encrypted',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50/50',
      borderColor: 'border-emerald-100',
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      desc: 'Free Insured Air Delivery',
      color: 'text-pink-500',
      bgColor: 'bg-pink-50/35',
      borderColor: 'border-pink-100/60',
    },
    {
      icon: Award,
      title: '3-Year Warranty',
      desc: 'Guaranteed 50k+ Hour Glow',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50/40',
      borderColor: 'border-indigo-100/60',
    },
    {
      icon: RotateCcw,
      title: 'Easy Returns',
      desc: '30-Day Risk-Free Trial',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50/40',
      borderColor: 'border-amber-100/60',
    },
  ];

  if (layout === 'row') {
    return (
      <div className={`flex flex-wrap items-center justify-between gap-4 py-4 px-2 border-t border-b border-slate-100 ${className}`} id="trust-signals-row">
        {signals.map((sig, idx) => {
          const IconComponent = sig.icon;
          return (
            <div key={idx} className="flex items-center gap-2.5 shrink-0" id={`trust-sig-row-item-${idx}`}>
              <div className={`p-1.5 rounded-lg ${sig.bgColor} ${sig.color}`}>
                <IconComponent className="h-4.5 w-4.5 stroke-[2.2]" />
              </div>
              <div>
                <h5 className="text-[11px] font-black uppercase tracking-wide font-mono text-slate-800 leading-none">{sig.title}</h5>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium leading-none">{sig.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (layout === 'stack') {
    return (
      <div className={`flex flex-col gap-3 ${className}`} id="trust-signals-stack">
        {signals.map((sig, idx) => {
          const IconComponent = sig.icon;
          return (
            <div
              key={idx}
              className={`flex items-start gap-3.5 p-3.5 bg-white border ${sig.borderColor} rounded-xl shadow-xs transition hover:shadow-sm`}
              id={`trust-sig-stack-item-${idx}`}
            >
              <div className={`p-2 rounded-xl shrink-0 ${sig.bgColor} ${sig.color}`}>
                <IconComponent className="h-5 w-5 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider font-mono text-slate-800 leading-tight">{sig.title}</h4>
                <p className="text-[11px] text-slate-500 font-medium mt-1 leading-relaxed">{sig.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Default block grid layout
  return (
    <div className={`grid grid-cols-2 gap-3.5 ${className}`} id="trust-signals-grid">
      {signals.map((sig, idx) => {
        const IconComponent = sig.icon;
        return (
          <div
            key={idx}
            className={`flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 p-3.5 bg-white border ${sig.borderColor} rounded-2xl shadow-xs transition hover:shadow-xs hover:border-slate-300`}
            id={`trust-sig-grid-item-${idx}`}
          >
            <div className={`p-2 rounded-xl shrink-0 ${sig.bgColor} ${sig.color}`}>
              <IconComponent className="h-5 w-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs font-black uppercase tracking-wider font-mono text-slate-800 leading-snug">
                {sig.title}
              </h4>
              <p className="text-[10.5px] text-slate-500 font-medium tracking-tight mt-0.5 leading-snug break-words">
                {sig.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
