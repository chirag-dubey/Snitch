import React from 'react'
import { useProduct } from '../products/hooks/useProduct';

const CreateProduct = () => {
  const { handleCreateProduct } = useProduct();

  return (
    <div className="relative bg-black text-zinc-100 antialiased min-h-screen selection:bg-[#D4AF37]/30 font-sans overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-black to-black opacity-80"></div>
      
      {/* TopAppBar */}
      <header className="relative z-50 w-full top-0 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-500">
        <div className="flex justify-between items-center px-6 h-20 w-full max-w-[600px] mx-auto">
          {/* Leading Icon */}
          <button aria-label="Go back" className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 rounded-full p-2 -ml-2 active:scale-90 flex items-center justify-center hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            <span className="material-symbols-outlined font-light">arrow_back</span>
          </button>
          
          {/* Headline */}
          <div className="flex flex-col items-center">
             <span className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]/70 mb-1">Boutique</span>
             <h1 className="font-serif text-2xl italic font-light text-zinc-100 tracking-wide">Create Product</h1>
          </div>
          
          {/* Trailing Action */}
          <button className="border border-[#D4AF37]/50 text-[#D4AF37] font-medium text-xs tracking-wider uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-500 px-5 py-2 -mr-2 rounded-sm active:scale-95 shadow-[0_0_10px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
            Publish
          </button>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="relative z-10 w-full max-w-[600px] mx-auto px-6 py-12 pb-32 flex flex-col gap-12">
        {/* Image Upload Section */}
        <section className="flex flex-col gap-6 animate-[fadeIn_0.8s_ease-out]">
          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-zinc-800"></div>
            <h2 className="font-medium text-[10px] text-[#D4AF37] uppercase tracking-[0.2em]">Imagery</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-zinc-800"></div>
          </div>
          
          <div className="relative w-full rounded-sm border border-zinc-800 bg-zinc-900/30 backdrop-blur-sm hover:bg-zinc-900/80 hover:border-[#D4AF37]/40 transition-all duration-500 cursor-pointer overflow-hidden group">
            {/* Hover Shimmer Effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#D4AF37]/5 to-transparent group-hover:animate-[shimmer_1.5s_infinite]"></div>
            
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center pointer-events-none relative z-10">
              <div className="w-16 h-16 rounded-full bg-black/50 border border-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#D4AF37] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all duration-700 ease-out">
                <span className="material-symbols-outlined text-[#D4AF37]/70 group-hover:text-[#D4AF37] text-3xl font-light transition-colors duration-500" style={{ fontVariationSettings: "'FILL' 0" }}>photo_camera</span>
              </div>
              <span className="font-serif italic text-lg text-zinc-300 tracking-wide mb-2">Select masterpiece</span>
              <span className="font-sans font-light text-xs text-zinc-600 uppercase tracking-wider">Up to 7 high-res images</span>
            </div>
            <input accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" multiple type="file" />
          </div>
        </section>

        {/* Product Details Section */}
        <section className="flex flex-col gap-10">
          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-zinc-800"></div>
            <h2 className="font-medium text-[10px] text-[#D4AF37] uppercase tracking-[0.2em]">Details</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-zinc-800"></div>
          </div>

          {/* Product Title */}
          <div className="relative group">
            <input className="peer w-full bg-transparent border-0 border-b border-zinc-800 px-2 py-4 font-serif text-xl text-zinc-100 placeholder-transparent focus:border-[#D4AF37] focus:ring-0 outline-none transition-all duration-500" id="product-title" placeholder="Title" type="text" />
            <label className="absolute left-2 -top-3.5 text-[10px] text-[#D4AF37] uppercase tracking-widest transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-placeholder-shown:font-serif peer-placeholder-shown:italic peer-placeholder-shown:tracking-normal peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-[#D4AF37] peer-focus:font-sans peer-focus:not-italic peer-focus:tracking-widest cursor-text" htmlFor="product-title">Nomenclature</label>
            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D4AF37] transition-all duration-700 peer-focus:w-full"></div>
          </div>

          {/* Description */}
          <div className="relative group mt-4">
            <textarea className="peer w-full bg-transparent border-0 border-b border-zinc-800 px-2 py-4 font-sans font-light text-sm text-zinc-300 placeholder-transparent focus:border-[#D4AF37] focus:ring-0 outline-none transition-all duration-500 resize-none leading-relaxed" id="product-description" placeholder="Description" rows="4"></textarea>
            <label className="absolute left-2 -top-3.5 text-[10px] text-[#D4AF37] uppercase tracking-widest transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-placeholder-shown:font-serif peer-placeholder-shown:italic peer-placeholder-shown:tracking-normal peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-[#D4AF37] peer-focus:font-sans peer-focus:not-italic peer-focus:tracking-widest cursor-text" htmlFor="product-description">The Narrative</label>
            <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D4AF37] transition-all duration-700 peer-focus:w-full"></div>
          </div>

          {/* Pricing Row */}
          <div className="grid grid-cols-12 gap-8 mt-4">
            {/* Price Amount */}
            <div className="col-span-7 relative group">
              <span className="absolute left-2 top-4 font-serif italic text-lg text-[#D4AF37]/50 peer-focus:text-[#D4AF37] transition-colors duration-300">$</span>
              <input className="peer w-full bg-transparent border-0 border-b border-zinc-800 px-2 py-4 pl-7 font-sans font-light text-lg text-zinc-100 placeholder-transparent focus:border-[#D4AF37] focus:ring-0 outline-none transition-all duration-500" id="price-amount" min="0" placeholder="0.00" step="0.01" type="number" />
              <label className="absolute left-2 -top-3.5 text-[10px] text-[#D4AF37] uppercase tracking-widest transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-placeholder-shown:font-serif peer-placeholder-shown:italic peer-placeholder-shown:tracking-normal peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-[#D4AF37] peer-focus:font-sans peer-focus:not-italic peer-focus:tracking-widest cursor-text" htmlFor="price-amount">Valuation</label>
              <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D4AF37] transition-all duration-700 peer-focus:w-full"></div>
            </div>

            {/* Currency */}
            <div className="col-span-5 relative group">
              <select className="peer w-full appearance-none bg-transparent border-0 border-b border-zinc-800 px-2 py-4 font-sans font-light text-base text-zinc-300 focus:border-[#D4AF37] focus:ring-0 outline-none transition-all duration-500 pr-8 cursor-pointer [&>option]:bg-zinc-900 [&>option]:text-zinc-300" id="currency">
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="CAD">CAD</option>
              </select>
              <label className="absolute left-2 -top-3.5 text-[10px] text-[#D4AF37] uppercase tracking-widest transition-all duration-300" htmlFor="currency">Currency</label>
              <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D4AF37] transition-all duration-700 peer-focus:w-full"></div>
              <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none text-[#D4AF37]/70">
                <span className="material-symbols-outlined text-[18px] font-light">expand_more</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}} />
    </div>
  )
}

export default CreateProduct
