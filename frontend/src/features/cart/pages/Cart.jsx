
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  updateQuantity,
  removeItem,
} from "../state/cart.slice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const bagItems = Array.isArray(cartItems) ? cartItems : [];

  // Get product information
  const getProduct = (item) => item.product || item;

  // Get product price
  const getPrice = (item) => {
    const price =
      item.price?.amount ??
      item.product?.price?.amount ??
      item.price ??
      item.product?.price ??
      0;

    const parsedPrice = Number(price);
    return Number.isFinite(parsedPrice) ? parsedPrice : 0;
  };

  // Get product image
  const getImage = (item) => {
    const product = getProduct(item);
    const image = product.images?.[0] || product.image;

    return typeof image === "string"
      ? image
      : image?.url || "";
  };

  // Get quantity
  const getQuantity = (item) => item.quantity || 1;

  // Get variant
  const getVariant = (item) =>
    item.variant || item.selectedVariant || {};

  // Format price
  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  // Increase / decrease quantity
  const handleQuantityChange = (item, change) => {
    dispatch(
      updateQuantity({
        cartItemId: item.cartItemId,
        change,
      })
    );
  };

  // Remove product from cart
  const handleRemoveItem = (item) => {
    dispatch(removeItem(item.cartItemId));
  };

  // Calculate subtotal
  const subtotal = bagItems.reduce(
    (total, item) =>
      total + getPrice(item) * getQuantity(item),
    0
  );

  // Total quantity
  const totalItems = bagItems.reduce(
    (total, item) => total + getQuantity(item),
    0
  );

  return (
    <div className="min-h-screen bg-[#090909] text-[#E8E4DA] font-sans">

      {/* HEADER */}
      <header className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">

          <button
            onClick={() => navigate("/")}
            className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 hover:text-[#D4AF37] transition"
          >
            ← Continue Shopping
          </button>

          <h1 className="text-2xl tracking-[0.35em] font-light">
            SNITCH
          </h1>

          <span className="text-[10px] tracking-widest text-[#D4AF37]">
            BAG ({totalItems})
          </span>

        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-20">

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.8fr_0.8fr] gap-12 lg:gap-24">

          {/* LEFT SECTION */}
          <section>

            <div className="mb-12">

              <p className="text-[#D4AF37] text-[10px] tracking-[0.4em] uppercase mb-4">
                Your Collection
              </p>

              <h2 className="text-4xl md:text-6xl font-serif font-light">
                Your Selection
              </h2>

              <p className="text-zinc-500 text-xs mt-4 tracking-wider">
                {totalItems} ITEMS SELECTED
              </p>

            </div>

            {/* EMPTY CART */}
            {bagItems.length === 0 ? (

              <div className="py-24 text-center border-y border-white/10">

                <div className="text-5xl text-[#D4AF37] mb-6">
                  ♡
                </div>

                <h3 className="font-serif text-3xl italic mb-4">
                  Your bag is empty
                </h3>

                <p className="text-sm text-zinc-500 mb-8">
                  Discover pieces that define your style.
                </p>

                <button
                  onClick={() => navigate("/")}
                  className="bg-[#D4AF37] text-black px-8 py-4 text-[10px] tracking-[0.2em] uppercase hover:bg-white transition"
                >
                  Explore Collection
                </button>

              </div>

            ) : (

              /* CART PRODUCTS */
              <div className="space-y-10">

                {bagItems.map((item, index) => {

                  const product = getProduct(item);
                  const variant = getVariant(item);
                  const image = getImage(item);
                  const quantity = getQuantity(item);
                  const price = getPrice(item);

                  const stock = Number(
                    item.stock ?? product.stock
                  );

                  const hasStockLimit = Number.isFinite(stock);

                  return (

                    <div
                      key={
                        item.cartItemId ||
                        item._id ||
                        item.id ||
                        product._id ||
                        index
                      }
                      className="grid grid-cols-[110px_1fr] md:grid-cols-[230px_1fr] gap-5 md:gap-8 border-b border-white/10 pb-10"
                    >

                      {/* PRODUCT IMAGE */}
                      <div className="aspect-[3/4] bg-[#171717] overflow-hidden">

                        {image ? (

                          <img
                            src={image}
                            alt={product.title || "Product"}
                            className="w-full h-full object-cover hover:scale-105 transition duration-700"
                          />

                        ) : (

                          <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs">
                            No Image
                          </div>

                        )}

                      </div>

                      {/* PRODUCT DETAILS */}
                      <div className="flex flex-col justify-between py-1 min-w-0">

                        <div>

                          <div className="flex flex-wrap justify-between items-start gap-3">

                            <h3 className="font-serif text-xl md:text-3xl font-normal">
                              {product.title || "Untitled Product"}
                            </h3>

                            <span className="text-sm text-[#D4AF37]">
                              {formatPrice(price)}
                            </span>

                          </div>

                          {/* COLOR AND SIZE */}
                          <div className="flex flex-wrap gap-3 mt-5">

                            {variant.color && (

                              <span className="bg-[#D4AF37] text-black px-3 py-1 text-[9px] tracking-widest uppercase">
                                {variant.color}
                              </span>

                            )}

                            {variant.size && (

                              <span className="border border-zinc-700 px-3 py-1 text-[9px] tracking-widest uppercase">
                                SIZE {variant.size}
                              </span>

                            )}

                          </div>

                          {/* STOCK */}
                          <p className="text-[10px] text-green-600 uppercase tracking-widest mt-6">

                            {hasStockLimit
                              ? `${stock} IN STOCK`
                              : "AVAILABLE"}

                          </p>

                        </div>

                        {/* QUANTITY AND REMOVE */}
                        <div className="flex items-center justify-between mt-8">

                          <div className="flex items-center border border-zinc-700">

                            {/* DECREASE */}
                            <button
                              onClick={() =>
                                handleQuantityChange(item, -1)
                              }
                              disabled={quantity <= 1}
                              className="px-4 py-2 text-zinc-400 hover:text-[#D4AF37] disabled:opacity-30"
                            >
                              −
                            </button>

                            <span className="text-xs px-2">
                              {quantity}
                            </span>

                            {/* INCREASE */}
                            <button
                              onClick={() =>
                                handleQuantityChange(item, 1)
                              }
                              disabled={
                                hasStockLimit &&
                                quantity >= stock
                              }
                              className="px-4 py-2 text-zinc-400 hover:text-[#D4AF37] disabled:opacity-30"
                            >
                              +
                            </button>

                          </div>

                          {/* REMOVE */}
                          <button
                            onClick={() => handleRemoveItem(item)}
                            className="text-[9px] uppercase tracking-[0.2em] text-zinc-500 hover:text-red-400 transition"
                          >
                            Remove
                          </button>

                        </div>

                        {/* ITEM TOTAL */}
                        <p className="text-[#D4AF37] text-xs mt-5">
                          Item Total: {formatPrice(price * quantity)}
                        </p>

                      </div>

                    </div>

                  );

                })}

              </div>

            )}

          </section>

          {/* RIGHT SECTION - ORDER SUMMARY */}
          <aside>

            <div className="lg:sticky lg:top-10">

              <h2 className="font-serif text-3xl mb-12">
                The Total
              </h2>

              <div className="space-y-8">

                {/* SUBTOTAL */}
                <div className="flex justify-between items-center">

                  <span className="text-[9px] tracking-[0.25em] text-zinc-500 uppercase">
                    Subtotal
                  </span>

                  <span className="text-sm">
                    {formatPrice(subtotal)}
                  </span>

                </div>

                {/* SHIPPING */}
                <div className="flex justify-between items-center">

                  <span className="text-[9px] tracking-[0.25em] text-zinc-500 uppercase">
                    Shipping
                  </span>

                  <span className="text-[9px] tracking-widest text-green-600 uppercase">
                    Complimentary
                  </span>

                </div>

                {/* DUTIES */}
                <div className="flex justify-between items-center">

                  <span className="text-[9px] tracking-[0.25em] text-zinc-500 uppercase">
                    Duties
                  </span>

                  <span className="text-[9px] tracking-widest text-zinc-400 uppercase">
                    Included
                  </span>

                </div>

                {/* TOTAL */}
                <div className="border-t border-white/10 pt-10">

                  <div className="flex justify-between items-center">

                    <span className="text-[9px] tracking-[0.25em] uppercase text-zinc-500">
                      Total Value
                    </span>

                    <span className="font-serif text-2xl text-[#D4AF37]">
                      {formatPrice(subtotal)}
                    </span>

                  </div>

                </div>

              </div>

              {/* CHECKOUT */}
              <button
                disabled={bagItems.length === 0}
                className="w-full mt-12 bg-[#D4AF37] text-black py-5 text-[10px] font-semibold tracking-[0.25em] uppercase hover:bg-white transition duration-500 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Proceed to Checkout
              </button>

              {/* CONTINUE SHOPPING */}
              <button
                onClick={() => navigate("/")}
                className="w-full mt-4 border border-zinc-700 py-5 text-[10px] tracking-[0.25em] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
              >
                Continue Shopping
              </button>

              {/* TRUST INFORMATION */}
              <div className="mt-12 text-center">

                <p className="text-[9px] text-zinc-600 tracking-[0.2em] leading-6">
                  YOUR STYLE DESERVES THE BEST.
                  <br />
                  SECURE SHOPPING EXPERIENCE.
                </p>

                <div className="flex justify-center gap-8 mt-6 text-zinc-500 text-lg">
                  <span>◇</span>
                  <span>♧</span>
                  <span>◈</span>
                </div>

              </div>

            </div>

          </aside>

        </div>

        {/* RECOMMENDATIONS SECTION */}
        <section className="mt-32 border-t border-white/10 pt-12">

          <p className="text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase mb-4">
            Curated For You
          </p>

          <h2 className="font-serif italic text-3xl md:text-4xl mb-5">
            Complement the silhouette
          </h2>

          <p className="text-zinc-500 text-xs mb-8">
            Explore more pieces from the Snitch collection.
          </p>

          <button
            onClick={() => navigate("/")}
            className="border border-zinc-700 px-8 py-4 text-[10px] tracking-[0.2em] uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] transition"
          >
            Discover More
          </button>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-20 py-10 text-center">

        <h2 className="text-xl tracking-[0.4em] font-light mb-4">
          SNITCH
        </h2>

        <p className="text-[9px] text-zinc-600 tracking-[0.3em]">
          © 2026 SNITCH CLOTHING. ALL RIGHTS RESERVED.
        </p>

      </footer>

    </div>
  );
};

export default Cart;
