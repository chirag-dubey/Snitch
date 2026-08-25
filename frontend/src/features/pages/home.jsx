import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../products/hooks/useProduct';
import { useAuth } from '../auth/hook/use.auth';

const normalizeProduct = (product, index) => ({
  id: product._id || product.id || `product-${index}`,
  title: product.title || 'Untitled product',
  description: product.description || '',
  price: product.price?.amount || '0',
  currency: product.price?.currency || 'INR',
  image: product.images?.[0]?.url || product.image?.url || '',
});

const Home = () => {
  const { handleLogout } = useAuth();
  const navigate = useNavigate();

  // Get products and logged-in user from Redux
  const user = useSelector((state) => state.auth.user);
 const products = useSelector((state) =>
  user?.role === "seller"
    ? state.product.sellerProducts
    : state.product.products
) || [];

  // Function that calls your backend GET /api/product API
 const {
  handleGetAllProducts,
  handleGetSellerProducts
} = useProduct();

  const [isLoading, setIsLoading] = useState(true);

 useEffect(() => {
  const fetchProducts = async () => {
    try {
      if (user?.role === "seller") {
        await handleGetSellerProducts();
      } else {
        await handleGetAllProducts();
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  fetchProducts();
}, [user?.role, handleGetAllProducts, handleGetSellerProducts]);

  // Convert backend product data into the format our UI needs
  const displayProducts = products.map(normalizeProduct);

  return (
    <div className="relative bg-black text-zinc-100 antialiased min-h-screen font-sans overflow-x-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-black to-black opacity-80 fixed"></div>

      {/* Header */}
      <header className="relative z-50 w-full bg-black/60 backdrop-blur-xl border-b border-white/5 sticky top-0">
        <div className="flex justify-between items-center px-6 h-20 w-full max-w-[1200px] mx-auto">

          <div className="hidden md:block w-24"></div>

          <div className="md:hidden w-10"></div>

          {/* Logo */}
          <div
            className="flex flex-col items-center justify-center absolute left-1/2 transform -translate-x-1/2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <h1
              className="font-sans text-3xl font-light text-zinc-100 tracking-[0.3em] uppercase"
              style={{ textShadow: '0 0 20px rgba(212,175,55,0.2)' }}
            >
              Snitch
            </h1>
          </div>

          {/* Header Buttons */}
          {/* Header Buttons */}
<div className="flex items-center gap-4">

  {/* Search */}
  <button
    aria-label="Search"
    className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 rounded-full p-2"
  >
    <span className="material-symbols-outlined text-[20px]">
      search
    </span>
  </button>

  {/* Cart */}
  <button
    aria-label="Cart"
    className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 rounded-full p-2 relative"
  >
    <span className="material-symbols-outlined text-[20px]">
      shopping_cart
    </span>

    <span className="absolute top-1 right-1 w-2 h-2 bg-[#D4AF37] rounded-full"></span>
  </button>

  {/* Sign In / Sign Out */}
  {user ? (
    <button
      onClick={async () => {
  await handleLogout();
  navigate('/login');
}}
      className="border border-[#D4AF37]/50 text-[#D4AF37] px-5 py-2 rounded-sm text-[10px] tracking-wider uppercase transition-all duration-300 hover:bg-[#D4AF37] hover:text-black active:scale-95 shadow-[0_3px_0_#8a721f] hover:shadow-[0_1px_0_#8a721f] hover:translate-y-[2px]"
    >
      Sign Out
    </button>
  ) : (
    <button
      onClick={() => navigate('/login')}
      className="border border-[#D4AF37]/50 text-[#D4AF37] px-5 py-2 rounded-sm text-[10px] tracking-wider uppercase transition-all duration-300 hover:bg-[#D4AF37] hover:text-black active:scale-95 shadow-[0_3px_0_#8a721f] hover:shadow-[0_1px_0_#8a721f] hover:translate-y-[2px]"
    >
      Sign In
    </button>
  )}

</div>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-12 pb-32">

        {/* Hero */}
        <section className="flex flex-col items-center text-center mt-8 mb-16">
          <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#D4AF37]">
            Premium Collection
          </p>

          <h2 className="max-w-3xl font-serif italic text-5xl leading-[1.1] text-zinc-100 md:text-6xl mb-6">
            Elegance in every detail.
          </h2>

          <p className="max-w-xl text-sm leading-7 text-zinc-400 font-light">
            Discover our latest collection of meticulously crafted pieces.
            Designed for those who appreciate understated luxury.
          </p>
        </section>

        {/* Catalogue */}
        <section>

          <div className="flex items-center gap-4 my-8">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-zinc-800"></div>

            <h2 className="font-medium text-[10px] text-[#D4AF37] uppercase tracking-[0.2em]">
              The Catalogue
            </h2>

            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-zinc-800"></div>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex justify-center items-center h-64">
              <div className="w-8 h-8 border-t-2 border-[#D4AF37] rounded-full animate-spin"></div>
            </div>
          )}

          {/* No Products */}
          {!isLoading && displayProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-black/50 border border-zinc-800 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[#D4AF37]/70 text-3xl">
                  inventory_2
                </span>
              </div>

              <span className="font-serif italic text-lg text-zinc-300 mb-2">
                No products available
              </span>

              <span className="text-xs text-zinc-600 uppercase tracking-wider">
                Check back later
              </span>
            </div>
          )}

          {/* Products */}
          {!isLoading && displayProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

              {displayProducts.map((product) => (

                <div
                  key={product.id}

                  onClick={() => {
                    console.log("CURRENT USER:", user);
                    if (user) {
                      navigate(`/product/${product.id}`);
                    } else {
                      navigate('/login');
                    }
                  }}

                  className="group cursor-pointer relative"
                >

                  {/* Product Image */}
                  <div className="relative aspect-[3/4] w-full bg-zinc-900 overflow-hidden rounded-sm border border-zinc-900 group-hover:border-[#D4AF37]/30">

                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-700">
                        <span className="material-symbols-outlined text-4xl">
                          image
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  </div>

                  {/* Product Information */}
                  <div className="pt-4 flex flex-col gap-1.5">

                    <div className="flex justify-between items-start gap-4">

                      <h3 className="font-serif italic text-lg text-zinc-100 leading-tight group-hover:text-[#D4AF37] transition-colors">
                        {product.title}
                      </h3>

                      <span className="font-sans font-light text-sm text-[#D4AF37] shrink-0">
                        {product.currency === 'INR' ? '₹' : product.currency}
                        {product.price}
                      </span>

                    </div>

                    <p className="text-xs text-zinc-500 font-light line-clamp-2">
                      {product.description}
                    </p>

                  </div>

                </div>

              ))}

            </div>
          )}

        </section>
      </main>

      {/* Animation */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `
      }} />

    </div>
  );
};

export default Home;