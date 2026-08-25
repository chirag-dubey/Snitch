import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../products/hooks/useProduct';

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
  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-zinc-900">
    {product?.images?.[0]?.url ? (
      <img
        src={product.images[0].url}
        alt={product.title}
        className="object-cover w-full h-full"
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

    <p className="text-sm text-zinc-400">
      {product?.description || ''}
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
          <div className="flex flex-col gap-stack-gap-sm mt-2">
  {product?.variant?.length > 0 ? (
    product.variant.map((variant, index) => (
      <div
        key={index}
        className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg border border-outline-variant hover:border-primary transition-colors"
      >
        <div className="flex flex-col gap-1">
          <span className="font-headline-md text-on-surface text-base">
            {Object.entries(variant.attributes || {})
              .map(([key, value]) => `${key}: ${value}`)
              .join(', ')}
          </span>

          <span className="font-body-sm text-on-surface-variant">
            ₹{variant.price?.amount || '0'}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-surface-container rounded-full px-3 py-1 border border-outline-variant">
            <span className="text-xs text-on-surface-variant">
              Stock:
            </span>

            <input
              className="bg-transparent border-none text-on-surface w-12 text-center focus:ring-0 p-0"
              type="number"
              defaultValue={variant.stock}
            />
          </div>

          <button
            aria-label="Edit Variant"
            className="text-on-surface-variant hover:text-primary transition-colors p-2"
          >
            <span className="material-symbols-outlined text-[20px]">
              edit
            </span>
          </button>
        </div>
      </div>
    ))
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
