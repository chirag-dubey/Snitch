import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from "../hooks/useProduct.js";

const SellerProductDetail = () => {
  const { productId } = useParams();
const navigate = useNavigate();

const {
  handleGetProductById
} = useProduct();

const [product, setProduct] = useState(null);

useEffect(() => {
  const fetchProduct = async () => {
    try {
      const data = await handleGetProductById(productId);
      setProduct(data);
    } catch (error) {
      console.error(error);
    }
  };

  fetchProduct();
}, [productId]);
  return (
    <div className="bg-surface text-on-surface min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-40 bg-surface dark:bg-surface shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center px-container-padding h-16 w-full max-w-[600px] mx-auto">
          <button
  aria-label="Back"
  onClick={() => navigate('/seller/dashboard')}
  className="text-primary dark:text-inverse-primary hover:bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors rounded-full p-2 flex items-center justify-center active:scale-95 duration-200 ease-out"
>
  <span className="material-symbols-outlined">
    arrow_back
  </span>
</button>
          <h1 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-on-surface truncate">Product Details</h1>
          <button className="text-primary dark:text-inverse-primary font-label-md text-label-md hover:bg-surface-container-low dark:hover:bg-surface-container-highest transition-colors rounded-full px-4 py-2 flex items-center justify-center active:scale-95 duration-200 ease-out">
            Save
          </button>
        </div>
      </header>
      <main className="w-full max-w-[600px] mx-auto px-margin-mobile pt-stack-gap-md flex flex-col gap-stack-gap-lg">
        {/* Hero Section */}
        {/* Hero Section */}
<section className="flex flex-col gap-4">
  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 p-2">
    {product?.images?.[0]?.url ? (
      <img
        src={product.images[0].url}
        alt={product.title}
        className="object-contain w-full h-full"
      />
    ) : (
      <div className="w-full h-full flex items-center justify-center">
        <span className="material-symbols-outlined text-5xl text-zinc-600">
          image
        </span>
      </div>
    )}
  </div>

  <div className="flex flex-col gap-2">
    <div className="flex justify-between items-start gap-4">
      <h2 className="text-2xl font-semibold text-zinc-100">
        {product?.title || 'Loading...'}
      </h2>

      <span className="text-xl text-[#D4AF37] shrink-0">
        ₹{product?.price?.amount || '0'}
      </span>
    </div>
<p className="text-base sm:text-lg leading-7 text-zinc-200 bg-zinc-900/70 border-l-2 border-[#D4AF37] rounded-r-lg px-4 py-4">
  {product?.description || 'No description available.'}
</p>
  </div>
</section>
        {/* Variant Management Section */}
        <section className="flex flex-col gap-stack-gap-md bg-surface-container rounded-xl p-container-padding">
          <div className="flex justify-between items-center">
            <h3 className="font-headline-md text-headline-md text-on-surface">Variants &amp; Inventory</h3>
            <button
  onClick={() => navigate(`/seller/product/${productId}/variant`)}
  className="bg-[#D4AF37] text-black font-medium px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white transition-colors"
>
  <span className="material-symbols-outlined text-[18px]">
    add
  </span>
  Add Variant
</button>
          </div>
    
<div className="flex flex-col gap-3 mt-3">

  {product?.variant?.length > 0 ? (

    product.variant.map((variant, index) => {

      const attributes = Object.fromEntries(
        Object.entries(variant.attributes || {})
      );

      return (
        <div
          key={variant._id || index}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-zinc-900 rounded-xl border border-zinc-700 hover:border-[#D4AF37] transition-colors"
        >

          {/* Variant image and details */}
          <div className="flex items-center gap-4">

            {variant.images?.[0]?.url ? (
              <img
                src={variant.images[0].url}
                alt={`${attributes.color || "Variant"} image`}
                className="w-16 h-20 object-cover rounded-lg"
              />
            ) : (
              <div className="w-16 h-20 bg-zinc-800 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-zinc-500">
                  image
                </span>
              </div>
            )}

            <div className="flex flex-col gap-2">

              <p className="text-zinc-100 font-medium capitalize">
                {Object.entries(attributes)
                  .map(([key, value]) => `${key}: ${value}`)
                  .join(", ") || "Variant details unavailable"}
              </p>

              <p className="text-[#D4AF37] font-medium">
                ₹{variant.price?.amount ?? 0}
              </p>

              <p className="text-xs text-zinc-400">
                {variant.images?.length || 0} images uploaded
              </p>

            </div>
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 bg-zinc-800 rounded-full px-4 py-2 w-fit">
            <span className="text-xs text-zinc-400">
              Stock:
            </span>

            <span className="text-sm text-white">
              {variant.stock ?? 0}
            </span>
          </div>

        </div>
      );
    })

  ) : (

    <p className="text-sm text-zinc-500 text-center py-6">
      No variants added yet.
    </p>

  )}

</div>

</section>
</main>
      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-surface dark:bg-surface-container-highest shadow-lg dark:shadow-none md:hidden">
        <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-tertiary-container px-3 py-1.5 hover:bg-surface-container-high dark:hover:bg-surface-container transition-all rounded-xl" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="inventory_2">inventory_2</span>
          <span className="font-label-sm text-label-sm text-center">Catalog</span>
        </a>
        <a className="flex flex-col items-center justify-center bg-primary-container dark:bg-primary text-on-primary-container dark:text-on-primary rounded-xl px-3 py-1.5 active:scale-[0.98] transition-transform duration-200" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="analytics">analytics</span>
          <span className="font-label-sm text-label-sm font-bold text-center">Inventory</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-tertiary-container px-3 py-1.5 hover:bg-surface-container-high dark:hover:bg-surface-container transition-all rounded-xl" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="receipt_long">receipt_long</span>
          <span className="font-label-sm text-label-sm text-center">Orders</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-on-tertiary-container px-3 py-1.5 hover:bg-surface-container-high dark:hover:bg-surface-container transition-all rounded-xl" href="#">
          <span className="material-symbols-outlined mb-1" data-icon="settings">settings</span>
          <span className="font-label-sm text-label-sm text-center">Settings</span>
        </a>
      </nav>
    </div>
  );
};

export default SellerProductDetail;
