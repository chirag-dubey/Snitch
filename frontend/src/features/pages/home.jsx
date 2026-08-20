import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../products/hooks/useProduct';

const previewProducts = [
  { id: 'preview-1', title: 'Obsidian Velvet Jacket', category: 'Outerwear', price: '450.00', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900&q=85' },
  { id: 'preview-2', title: 'Silk Noir Trousers', category: 'Tailoring', price: '295.00', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=85' },
  { id: 'preview-3', title: 'Midnight Silk Shirt', category: 'Essentials', price: '185.00', image: 'https://images.unsplash.com/photo-1602811461288-bac719e79b90?w=900&q=85' },
  { id: 'preview-4', title: 'Gilded Chain Necklace', category: 'Accessories', price: '120.00', image: 'https://images.unsplash.com/photo-1599643478524-fb66f70d00ea?w=900&q=85' },
];

const normalizeProduct = (product, index) => ({
  id: product._id || product.id || `product-${index}`,
  title: product.title || 'Untitled creation',
  category: product.category || 'Collection',
  description: product.description || 'A considered piece from the Snitch collection.',
  price: product.price?.amount || product.price || '0.00',
  currency: product.price?.currency || 'USD',
  image: product.image?.url || product.images?.[0] || '',
});

const Home = () => {
  const navigate = useNavigate();
  const products = useSelector((state) => state.product.products);
  const { handleGetAllProducts } = useProduct();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Pieces');
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await handleGetAllProducts();
      } catch (error) {
        setHasError(true);
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, [handleGetAllProducts]);

  const displayProducts = products && products.length > 0 ? products.map(normalizeProduct) : previewProducts;
  const categories = ['All Pieces', ...new Set(displayProducts.map((product) => product.category))];
  
  const filteredProducts = useMemo(() => displayProducts.filter((product) => {
    const matchesCategory = activeCategory === 'All Pieces' || product.category === activeCategory;
    const searchText = `${product.title} ${product.category}`.toLowerCase();
    return matchesCategory && searchText.includes(query.toLowerCase());
  }), [activeCategory, displayProducts, query]);

  return (
    
    <div className="relative bg-black text-zinc-100 antialiased min-h-screen selection:bg-[#D4AF37]/30 font-sans overflow-x-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-black to-black opacity-80 fixed"></div>
      
      {/* TopAppBar */}
      <header className="relative z-50 w-full top-0 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-500 sticky">
        <div className="flex justify-between items-center px-6 h-20 w-full max-w-[1200px] mx-auto">
          {/* Leading Space (to keep layout balanced if needed, though center is absolute) */}
          <div className="hidden md:block w-24"></div>
          
          <div className="md:hidden w-10"></div>
          
          {/* Headline - Brand Name */}
          <div className="flex flex-col items-center justify-center absolute left-1/2 transform -translate-x-1/2 cursor-pointer" onClick={() => navigate('/')}>
             <h1 className="font-sans text-3xl font-light text-zinc-100 tracking-[0.3em] uppercase" style={{ textShadow: '0 0 20px rgba(212,175,55,0.2)' }}>Snitch</h1>
          </div>
          
          {/* Trailing Action */}
          <div className="flex items-center gap-4">
             <button aria-label="Search" className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 rounded-full p-2 active:scale-90 flex items-center justify-center">
                <span className="material-symbols-outlined font-light text-[20px]">search</span>
             </button>
             <button aria-label="Cart" className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 rounded-full p-2 active:scale-90 flex items-center justify-center relative">
                <span className="material-symbols-outlined font-light text-[20px]">shopping_cart</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#D4AF37] rounded-full"></span>
             </button>
             <button onClick={() => navigate('/login')} className="hidden md:flex border border-[#D4AF37]/50 text-[#D4AF37] font-medium text-[10px] tracking-wider uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-500 px-5 py-2 rounded-sm active:scale-95 shadow-[0_0_10px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] items-center gap-2">
               Sign In
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-12 pb-32 flex flex-col gap-16">
        
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center mt-8 mb-4 animate-[fadeIn_0.8s_ease-out]">
            <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#D4AF37]">Premium Collection</p>
            <h2 className="max-w-3xl font-serif italic text-5xl leading-[1.1] text-zinc-100 md:text-6xl mb-6">Elegance in every detail.</h2>
            <p className="max-w-xl text-sm leading-7 text-zinc-400 font-light">Discover our latest collection of meticulously crafted pieces. Designed for those who appreciate understated luxury.</p>
        </section>

        <section className="flex flex-col gap-8 animate-[fadeIn_1s_ease-out]">
          
          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                 <button 
                   key={category} 
                   onClick={() => setActiveCategory(category)} 
                   className={`px-5 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 rounded-sm ${activeCategory === category ? 'bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]' : 'border border-zinc-800 text-zinc-500 hover:border-[#D4AF37]/50 hover:text-zinc-300'}`}
                 >
                   {category}
                 </button>
              ))}
            </div>
            
            <div className="relative w-full md:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[18px]">search</span>
              <input 
                value={query} 
                onChange={(event) => setQuery(event.target.value)} 
                placeholder="Search pieces..." 
                className="w-full bg-zinc-900/50 border border-zinc-800 text-sm text-zinc-100 rounded-sm pl-10 pr-4 py-2.5 outline-none placeholder:text-zinc-600 focus:border-[#D4AF37]/60 transition-colors focus:shadow-[0_0_10px_rgba(212,175,55,0.1)]" 
              />
            </div>
          </div>
          
          {/* Section Divider */}
          <div className="flex items-center gap-4 my-2">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-zinc-800"></div>
            <h2 className="font-medium text-[10px] text-[#D4AF37] uppercase tracking-[0.2em]">The Catalogue</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-zinc-800"></div>
          </div>

          {/* Product Grid */}
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
               <div className="w-8 h-8 border-t-2 border-[#D4AF37] rounded-full animate-spin"></div>
            </div>
          ) : hasError && displayProducts === previewProducts ? (
             <div className="text-center py-10">
               <p className="inline-block border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-6 py-3 text-xs text-zinc-400 rounded-sm">Displaying preview collection. Live catalogue reconnecting.</p>
             </div>
          ) : null}

          {!isLoading && filteredProducts.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
                <div className="w-16 h-16 rounded-full bg-black/50 border border-zinc-800 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                  <span className="material-symbols-outlined text-[#D4AF37]/70 text-3xl font-light">search_off</span>
                </div>
                <span className="font-serif italic text-lg text-zinc-300 tracking-wide mb-2">No pieces found</span>
                <span className="font-sans font-light text-xs text-zinc-600 uppercase tracking-wider">Try adjusting your search or filters</span>
             </div>
          ) : (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {filteredProducts.map((product) => (
                 <div 
                   key={product.id} 
                   onClick={() => navigate(`/product/${product.id}`)}
                   className="group cursor-pointer relative"
                 >
                   <div className="relative aspect-[3/4] w-full bg-zinc-900 overflow-hidden rounded-sm border border-zinc-900 transition-colors group-hover:border-[#D4AF37]/30">
                     {product.image ? (
                       <img src={product.image} alt={product.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                     ) : (
                       <div className="w-full h-full flex items-center justify-center text-zinc-700">
                         <span className="material-symbols-outlined text-4xl font-light">image</span>
                       </div>
                     )}
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                     <span className="absolute left-3 top-3 bg-black/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 text-[8px] uppercase tracking-[0.2em] text-zinc-300">
                       {product.category}
                     </span>
                     
                     {/* Add to cart quick action */}
                     <div className="absolute bottom-4 left-0 w-full flex justify-center translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 px-4">
                        <button className="w-full bg-[#D4AF37] hover:bg-white text-black font-medium text-[10px] tracking-widest uppercase py-3 rounded-sm transition-colors duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                           Quick Add
                        </button>
                     </div>
                   </div>
                   
                   <div className="pt-4 flex flex-col gap-1.5">
                     <div className="flex justify-between items-start gap-4">
                        <h3 className="font-serif italic text-lg text-zinc-100 leading-tight group-hover:text-[#D4AF37] transition-colors duration-300">{product.title}</h3>
                        <span className="font-sans font-light text-sm text-[#D4AF37] shrink-0">
                          {product.currency === 'USD' ? '$' : product.currency}{product.price}
                        </span>
                     </div>
                     <p className="text-xs text-zinc-500 font-light line-clamp-1">{product.description}</p>
                   </div>
                 </div>
               ))}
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

export default Home;
