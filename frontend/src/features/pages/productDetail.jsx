import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../products/hooks/useProduct';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { handleGetProductById } = useProduct();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await handleGetProductById(productId);
        setProduct(data);
      } catch (err) {
        setError('Product not found or could not be loaded.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const images = product?.images?.length > 0
    ? product.images
    : product?.image?.url
      ? [product.image.url]
      : [];

  return (
    <div className="relative bg-black text-zinc-100 antialiased min-h-screen selection:bg-[#D4AF37]/30 font-sans overflow-x-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-black to-black opacity-80 fixed"></div>

      {/* Header */}
      <header className="relative z-50 w-full top-0 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-500 sticky">
        <div className="flex justify-between items-center px-6 h-20 w-full max-w-[1200px] mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 flex items-center gap-2 text-[11px] uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back
          </button>

          <div
            className="absolute left-1/2 transform -translate-x-1/2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <h1
              className="font-sans text-3xl font-light text-zinc-100 tracking-[0.3em] uppercase"
              style={{ textShadow: '0 0 20px rgba(212,175,55,0.2)' }}
            >
              Snitch
            </h1>
          </div>

          <button
            aria-label="Cart"
            className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 rounded-full p-2 active:scale-90 relative"
          >
            <span className="material-symbols-outlined font-light text-[20px]">shopping_cart</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#D4AF37] rounded-full"></span>
          </button>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-12 pb-32">
        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center h-96">
            <div className="w-8 h-8 border-t-2 border-[#D4AF37] rounded-full animate-spin"></div>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-full bg-black/50 border border-zinc-800 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[#D4AF37]/70 text-3xl font-light">sentiment_dissatisfied</span>
            </div>
            <span className="font-serif italic text-xl text-zinc-300 mb-3">{error}</span>
            <button
              onClick={() => navigate('/')}
              className="mt-6 border border-[#D4AF37]/50 text-[#D4AF37] text-[10px] tracking-widest uppercase px-6 py-3 hover:bg-[#D4AF37] hover:text-black transition-all duration-500 rounded-sm"
            >
              Back to Collection
            </button>
          </div>
        )}

        {/* Product Content */}
        {!isLoading && product && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 animate-[fadeIn_0.6s_ease-out]">
            {/* Image Panel */}
            <div className="flex flex-col gap-4">
              <div className="relative aspect-[3/4] w-full bg-zinc-900 overflow-hidden rounded-sm border border-zinc-800 group">
                {images.length > 0 ? (
                  <img
                    src={images[selectedImage]}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-700">
                    <span className="material-symbols-outlined text-5xl font-light">image</span>
                  </div>
                )}
                {/* Category Badge */}
                {product.category && (
                  <span className="absolute left-3 top-3 bg-black/80 backdrop-blur-sm border border-white/10 px-2.5 py-1 text-[8px] uppercase tracking-[0.2em] text-zinc-300">
                    {product.category}
                  </span>
                )}
              </div>

              {/* Thumbnail strip (if multiple images) */}
              {images.length > 1 && (
                <div className="flex gap-3">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-16 h-20 overflow-hidden rounded-sm border transition-all duration-300 flex-shrink-0 ${selectedImage === i ? 'border-[#D4AF37]' : 'border-zinc-800 hover:border-zinc-600'}`}
                    >
                      <img src={img} alt={`view-${i}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Panel */}
            <div className="flex flex-col justify-start pt-4 lg:pt-8 gap-8">
              {/* Title & Price */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
                  {product.category || 'Collection'}
                </p>
                <h2 className="font-serif italic text-4xl text-zinc-100 leading-tight mb-4">
                  {product.title}
                </h2>
                <div className="flex items-center gap-4">
                  <span className="text-2xl text-[#D4AF37] font-light">
                    {product.price?.currency === 'USD' ? '$' : product.price?.currency || '$'}
                    {product.price?.amount || product.price || '—'}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="h-[1px] bg-gradient-to-r from-zinc-800 to-transparent"></div>

              {/* Description */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-3">About this piece</p>
                <p className="text-sm text-zinc-400 leading-7 font-light">
                  {product.description || 'A considered piece from the Snitch collection.'}
                </p>
              </div>

              {/* Seller Info */}
              {product.seller && (
                <div className="flex items-center gap-3 py-4 border-t border-zinc-800/60">
                  <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center">
                    <span className="material-symbols-outlined text-zinc-400 text-[18px]">person</span>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-zinc-600">Listed by</p>
                    <p className="text-sm text-zinc-300">{product.seller.name || product.seller.email || 'Snitch Seller'}</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-3 mt-2">
                <button className="w-full bg-[#D4AF37] hover:bg-white text-black font-medium text-[11px] tracking-[0.2em] uppercase py-4 rounded-sm transition-colors duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                  Add to Cart
                </button>
                <button className="w-full border border-[#D4AF37]/40 text-[#D4AF37] hover:border-[#D4AF37] font-medium text-[11px] tracking-[0.2em] uppercase py-4 rounded-sm transition-all duration-300">
                  Save to Wishlist
                </button>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-2 text-[10px] text-zinc-600 uppercase tracking-wider">
                <span className="material-symbols-outlined text-[14px]">verified</span>
                Authenticated by Snitch
              </div>
            </div>
          </div>
        )}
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

export default ProductDetail;
