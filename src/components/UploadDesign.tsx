import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, PhoneCall, Mail, MessageSquare, Clock, ArrowRight } from 'lucide-react';

export default function UploadDesign() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [placement, setPlacement] = useState<'Indoor' | 'Outdoor'>('Indoor');
  const [signType, setSignType] = useState('LED Neon Sign');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  
  const [submitted, setSubmitted] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert('Please fill out all required contact fields (Name, Email, Phone).');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center" id="upload-submission-complete">
        <div className="bg-indigo-50 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-10 w-10 text-indigo-600" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Design Request Received!</h2>
        <p className="text-sm text-slate-500 mt-4 max-w-lg mx-auto leading-relaxed">
          Thank you, <strong>{name}</strong>! We've received your image vectors and custom requirements. Our premium design engineers are mapping out your 1:1 blueprint scale visual mock-up now.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-50 border border-slate-100/80 rounded-2xl p-6 mt-10 text-left">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] text-slate-400 font-mono tracking-wider font-bold uppercase">Timeframe</span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <Clock className="h-4 w-4 text-indigo-600" />
              Within 2-4 Hours
            </div>
            <p className="text-[10px] text-slate-400">Complete draft turnaround.</p>
          </div>
          <div className="flex flex-col gap-1.5 sm:border-x sm:border-slate-200 sm:px-6">
            <span className="text-[10px] text-slate-400 font-mono tracking-wider font-bold uppercase">Mockup Mode</span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <Mail className="h-4 w-4 text-pink-500" />
              Sent to: {email}
            </div>
            <p className="text-[10px] text-slate-400">We will mail PDF & CAD renders.</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] text-slate-400 font-mono tracking-wider font-bold uppercase">Direct Hotline</span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <PhoneCall className="h-4 w-4 text-emerald-600" />
              +1-800-555-NEON
            </div>
            <p className="text-[10px] text-slate-400">Call to prioritize your request.</p>
          </div>
        </div>

        <button
          onClick={() => {
            setSubmitted(false);
            setName('');
            setEmail('');
            setPhone('');
            setBusinessName('');
            setWidth('');
            setHeight('');
            setDescription('');
            setFileName(null);
          }}
          className="mt-10 bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3.5 rounded-xl transition"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="upload-design-root">
      
      {/* Intro header block */}
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <span className="px-3 py-1 bg-pink-100 text-pink-600 text-[10px] font-mono font-bold tracking-widest uppercase rounded-full">No Obligation</span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-4">Get a Free 3D Render & Exact Quote</h1>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          Have an existing brand font logo, trademark design, or graphic file? Upload it here. Our custom technical designers will furnish dynamic previews and precise budget quotes absolute free.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Informational Col: Explains the process (4 cols) */}
        <div className="lg:col-span-4 bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-3xl" id="uploader-explanation-stage">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest font-mono">Our Flow Process</h3>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">Simple steps to turn any customized graphic file into dynamic physical lighting.</p>
          
          <div className="flex flex-col gap-6 mt-8 font-sans">
            <div className="flex gap-4">
              <span className="h-6 w-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black flex items-center justify-center font-mono">1</span>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Submit Your File</h4>
                <p className="text-xs text-slate-500 mt-1 leading-snug">Input dimensions and drop vector structures (.SVG, .AI, .PDF or raw images) in our form.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="h-6 w-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black flex items-center justify-center font-mono">2</span>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Receive scale 3D proofs</h4>
                <p className="text-xs text-slate-500 mt-1 leading-snug">Our drafting room maps out exact neon-tube placements and acrylic backing board dimensions.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="h-6 w-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black flex items-center justify-center font-mono">3</span>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Handcrafting & Glow test</h4>
                <p className="text-xs text-slate-500 mt-1 leading-snug">Upon confirmation order, we fabricate and continuous-run glow test for 24h to certify safety.</p>
              </div>
            </div>
          </div>

          {/* Quick contact trigger */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 mt-10">
            <h4 className="text-xs font-bold font-mono tracking-wide flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4 text-pink-500" />
              Need Immediate Call?
            </h4>
            <p className="text-[10px] text-slate-300 mt-2 leading-snug">Chat directly with an operations coordinator via live phone queue or email.</p>
            <div className="flex items-center gap-3 mt-4 text-xs font-mono font-bold">
              <a href="tel:+18005553011" className="text-emerald-400 hover:underline">+1-800-555-NEON</a>
              <span className="text-slate-600">|</span>
              <a href="mailto:design@crazyneon.com" className="text-pink-400 hover:underline">design@neon.net</a>
            </div>
          </div>
        </div>

        {/* Right Form Col (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm" id="upload-form-card">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* Contact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none"
                  placeholder="e.g. David Miller"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  id="form-customer-name"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none"
                  placeholder="e.g. david@yourcompany.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="form-customer-email"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none"
                  placeholder="e.g. +1 555-0199"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  id="form-customer-phone"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                  Business Name (Optional)
                </label>
                <input
                  type="text"
                  className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none"
                  placeholder="e.g. Blue Bottle Cafe"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  id="form-customer-business"
                />
              </div>
            </div>

            {/* Spec Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-6">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2.5">
                  Requested Sign technology Type
                </label>
                <select
                  className="w-full text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none"
                  value={signType}
                  onChange={(e) => setSignType(e.target.value)}
                  id="form-sign-type-select"
                >
                  <option value="LED Neon Sign">LED Neon Cursive Sign</option>
                  <option value="Custom Graphic Logo">Custom Outline Shape Logo</option>
                  <option value="Channel Letters">Premium Metal Channel Letters</option>
                  <option value="Double Sided Lightbox">Double-sided Projection Lightbox</option>
                  <option value="Acrylic Flat Board">Flat Acrylic Letters set</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2.5">
                  Placement Area environment
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPlacement('Indoor')}
                    className={`flex-1 py-3 text-xs font-bold rounded-xl border transition ${placement === 'Indoor' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-transparent text-slate-500 border-slate-200 hover:text-slate-900'}`}
                    title="Select Indoor environment"
                  >
                    Indoor Drywall
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlacement('Outdoor')}
                    className={`flex-1 py-3 text-xs font-bold rounded-xl border transition ${placement === 'Outdoor' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-transparent text-slate-500 border-slate-200 hover:text-slate-900'}`}
                    title="Select Outdoor environment"
                  >
                    Outdoor Waterproof
                  </button>
                </div>
              </div>
            </div>

            {/* Dimensions limits */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                  Estimated Width (Inches)
                </label>
                <input
                  type="number"
                  className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none"
                  placeholder="e.g. 30"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  id="form-width-input"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                  Estimated Height (Inches)
                </label>
                <input
                  type="number"
                  className="w-full text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none"
                  placeholder="e.g. 15"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  id="form-height-input"
                />
              </div>
            </div>

            {/* File drag-and-drop zone */}
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                Drop Your Design Files (AI, SVG, PDF, or JPG/PNG image vectors)
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 hover:bg-slate-50 transition text-center relative cursor-pointer" id="logo-request-file-droparea">
                <input type="file" accept=".svg,.ai,.pdf,.png,.jpg,.jpeg" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileUpload} />
                <UploadCloud className="h-10 w-10 text-slate-400 mx-auto" />
                <h4 className="text-xs font-bold text-slate-800 mt-3">
                  {fileName ? `Attached: ${fileName}` : 'Drag & drop sign file, or browse from device'}
                </h4>
                <p className="text-[10px] text-slate-400 mt-1 leading-normal">Fully supports high resolution vectors. Maximum upload file bundle: 50MB.</p>
              </div>
            </div>

            {/* Details notes */}
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">
                Outline details / slogans / specific requests
              </label>
              <textarea
                className="w-full text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 p-3 rounded-xl focus:outline-none"
                rows={3}
                placeholder="List any preferred colors, dynamic typography requests, or special location setups..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                id="form-details-textbox"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-4.5 rounded-xl transition flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5"
              id="submit-request-form-btn"
            >
              Submit Design Outline Form
              <ArrowRight className="h-4 w-4 text-white" />
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
