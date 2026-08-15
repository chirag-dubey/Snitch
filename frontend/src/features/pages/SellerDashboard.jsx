import React, { useEffect, useState } from 'react';
import { useProduct } from '../products/hooks/useProduct';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const SellerDashboard = () => {
  const { handleGetSellerProducts } = useProduct();
  const sellerProducts = useSelector((state) => state.product.sellerProducts);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await handleGetSellerProducts();
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // For visual testing since API might be failing or empty
  const mockProducts = [
    { id: 1, title: 'Obsidian Velvet Jacket', price: '450.00', status: 'Published', images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'] },
    { id: 2, title: 'Silk Noir Trousers', price: '295.00', status: 'Draft', images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80'] },
    { id: 3, title: 'Midnight Silk Shirt', price: '185.00', status: 'Published', images: ['https://images.unsplash.com/photo-1602811461288-bac719e79b90?w=800&q=80'] },
    { id: 4, title: 'Gilded Chain Necklace', price: '120.00', status: 'Out of Stock', images: ['https://images.unsplash.com/photo-1599643478524-fb66f70d00ea?w=800&q=80'] },
  ];
  
  const displayProducts = sellerProducts && sellerProducts.length > 0 ? sellerProducts : mockProducts;

  return (
    <div className="relative bg-black text-zinc-100 antialiased min-h-screen selection:bg-[#D4AF37]/30 font-sans overflow-x-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-black to-black opacity-80 fixed"></div>
      
      {/* TopAppBar */}
      <header className="relative z-50 w-full top-0 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-500 sticky">
        <div className="flex justify-between items-center px-6 h-20 w-full max-w-[1200px] mx-auto">
          {/* Leading Icon */}
          <button aria-label="Menu" className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 rounded-full p-2 -ml-2 active:scale-90 flex items-center justify-center hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            <span className="material-symbols-outlined font-light">dashboard</span>
          </button>
          
          {/* Headline */}
          <div className="flex flex-col items-center justify-center">
             <span className="text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]/70 mb-1">Seller Dashboard</span>
             <h1 className="font-sans text-3xl font-light text-zinc-100 tracking-[0.3em] uppercase" style={{ textShadow: '0 0 20px rgba(212,175,55,0.2)' }}>Snitch</h1>
          </div>
          
          {/* Trailing Action */}
          <button onClick={() => navigate('/seller/create-product')} className="border border-[#D4AF37]/50 text-[#D4AF37] font-medium text-xs tracking-wider uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-500 px-5 py-2 -mr-2 rounded-sm active:scale-95 shadow-[0_0_10px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">add</span>
            Create
          </button>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-12 pb-32 flex flex-col gap-12">
        <section className="flex flex-col gap-6 animate-[fadeIn_0.8s_ease-out]">
          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-zinc-800"></div>
            <h2 className="font-medium text-[10px] text-[#D4AF37] uppercase tracking-[0.2em]">Your Masterpieces</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-zinc-800"></div>
          </div>
          
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
               <div className="w-8 h-8 border-t-2 border-[#D4AF37] rounded-full animate-spin"></div>
            </div>
          ) : displayProducts && displayProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
              {displayProducts.map((product, index) => (
                <div key={product.id || index} className="group relative rounded-sm border border-zinc-800 bg-zinc-900/30 overflow-hidden hover:border-[#D4AF37]/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.1)]">
                  <div className="aspect-[3/4] w-full bg-zinc-900 relative overflow-hidden">
                    {product.images && product.images[0] ? (
                      <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-700">
                        <span className="material-symbols-outlined text-4xl font-light">image</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute bottom-0 left-0 w-full p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex justify-end gap-2">
                       <button className="bg-white/10 hover:bg-[#D4AF37] text-white hover:text-black p-2 rounded-full backdrop-blur-md transition-colors duration-300 flex items-center justify-center">
                         <span className="material-symbols-outlined text-[18px]">edit</span>
                       </button>
                       <button className="bg-white/10 hover:bg-red-500/80 text-white p-2 rounded-full backdrop-blur-md transition-colors duration-300 flex items-center justify-center">
                         <span className="material-symbols-outlined text-[18px]">delete</span>
                       </button>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col gap-2 relative z-10 bg-gradient-to-b from-zinc-900/50 to-black/80">
                    <h3 className="font-serif italic text-lg text-zinc-100 truncate">{product.title || "Untitled Creation"}</h3>
                    <div className="flex justify-between items-center mt-2">
                      <span className="font-sans font-light text-sm text-[#D4AF37]">${product.price || "0.00"}</span>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{product.status || 'Published'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
              <div className="w-16 h-16 rounded-full bg-black/50 border border-zinc-800 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                <span className="material-symbols-outlined text-[#D4AF37]/70 text-3xl font-light">inventory_2</span>
              </div>
              <span className="font-serif italic text-lg text-zinc-300 tracking-wide mb-2">No masterpieces yet</span>
              <span className="font-sans font-light text-xs text-zinc-600 uppercase tracking-wider mb-8">Your atelier awaits its first creation</span>
              <button onClick={() => navigate('/seller/create-product')} className="border border-[#D4AF37]/50 text-[#D4AF37] font-medium text-xs tracking-wider uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-500 px-6 py-3 rounded-sm active:scale-95 shadow-[0_0_10px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                Begin Creating
              </button>
            </div>
          )}
        </section>
      </main>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </div>
  );
};

export default SellerDashboard;
