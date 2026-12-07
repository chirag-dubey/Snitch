
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProduct.js";
import { useDispatch } from "react-redux";
import { addItems } from "../../cart/state/cart.slice";
const [showCartMessage, setShowCartMessage] = useState(false);

const getAttributes = (variant) => {
  if (!variant?.attributes) return {};
  if (variant.attributes instanceof Map) {
    return Object.fromEntries(variant.attributes);
  }
  return variant.attributes;
};

const getImageUrl = (image) => {
  if (!image) return "";
  if (typeof image === "string") return image.trim();

  if (typeof image === "object") {
    return (image.url || image.src || image.fileUrl || "").trim();
  }

  return "";
};

const getUniqueImages = (imageList = []) => {
  if (!Array.isArray(imageList)) return [];

  return [
    ...new Set(
      imageList.map(getImageUrl).filter((url) => url.length > 0)
    ),
  ];
};

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { handleGetProductById } = useProduct();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [failedImages, setFailedImages] = useState([]);

  // Fetch product
  useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await handleGetProductById(productId);

        if (active) setProduct(data);
      } catch (err) {
        console.error("Product fetch failed:", err);
        if (active) setError("Product not found or could not be loaded.");
      } finally {
        if (active) setIsLoading(false);
      }
    };

    fetchProduct();

    return () => {
      active = false;
    };
  }, [productId, handleGetProductById]);

  const variants = product?.variant || [];

  // Available colors
  const colorOptions = useMemo(() => {
    const colors = variants
      .map((variant) => getAttributes(variant).color)
      .filter(Boolean);

    return [...new Set(colors)];
  }, [variants]);

  // Set default variant
  useEffect(() => {
    if (!product) return;

    if (colorOptions.length > 0) {
      const firstColor = colorOptions[0];

      setSelectedColor(firstColor);

      const firstVariant = variants.find(
        (variant) => getAttributes(variant).color === firstColor
      );

      setSelectedSize(getAttributes(firstVariant).size || "");
    } else if (variants.length > 0) {
      setSelectedColor("");
      setSelectedSize(getAttributes(variants[0]).size || "");
    } else {
      setSelectedColor("");
      setSelectedSize("");
    }

    setSelectedImage(0);
    setQuantity(1);
  }, [product, colorOptions, variants]);

  // Variants for selected color
  const colorVariants = useMemo(() => {
    if (!selectedColor) return variants;

    return variants.filter(
      (variant) => getAttributes(variant).color === selectedColor
    );
  }, [variants, selectedColor]);

  // Available sizes
  const sizeOptions = useMemo(() => {
    return [
      ...new Set(
        colorVariants
          .map((variant) => getAttributes(variant).size)
          .filter(Boolean)
      ),
    ];
  }, [colorVariants]);

  // Selected variant
  const selectedVariant = useMemo(() => {
    if (!variants.length) return null;

    if (selectedColor && selectedSize) {
      return (
        variants.find((variant) => {
          const attributes = getAttributes(variant);

          return (
            attributes.color === selectedColor &&
            attributes.size === selectedSize
          );
        }) || null
      );
    }

    return variants[0] || null;
  }, [variants, selectedColor, selectedSize]);

  // Gallery images: selected variant first, then product images
  const images = useMemo(() => {
    const variantImages = getUniqueImages(selectedVariant?.images);
    const productImages = getUniqueImages(product?.images);
    const singleProductImage = getImageUrl(product?.image);

    return [
      ...new Set([
        ...variantImages,
        ...productImages,
        ...(singleProductImage ? [singleProductImage] : []),
      ]),
    ];
  }, [product, selectedVariant]);

  const validImages = useMemo(
    () => images.filter((image) => !failedImages.includes(image)),
    [images, failedImages]
  );

  // Reset gallery when variant changes
  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
  }, [selectedVariant]);

  const activeImageIndex = Math.min(
    selectedImage,
    Math.max(validImages.length - 1, 0)
  );

  const activeImage = validImages[activeImageIndex];

  // Price
  const displayedPrice =
    selectedVariant?.price?.amount ?? product?.price?.amount ?? 0;

  const currency =
    selectedVariant?.price?.currency ||
    product?.price?.currency ||
    "INR";

  // Stock
  const availableStock = Number(
    selectedVariant?.stock ??
    (variants.length === 0 ? product?.stock : 0) ??
    0
  );

  const isInStock = availableStock > 0;

  const formatPrice = (amount) => {
    if (currency === "INR") {
      return `₹${Number(amount).toLocaleString("en-IN")}`;
    }

    return `${currency} ${Number(amount).toLocaleString()}`;
  };

  // Change color
  const handleColorChange = (color) => {
    setSelectedColor(color);

    const firstVariant = variants.find(
      (variant) => getAttributes(variant).color === color
    );

    setSelectedSize(getAttributes(firstVariant).size || "");
    setSelectedImage(0);
  };

  // Quantity
  const handleQuantityChange = (change) => {
    setQuantity((current) => {
      const next = current + change;

      if (next < 1 || next > availableStock) return current;

      return next;
    });
  };

  // Add to cart
  const handleAddToCart = () => {
  if (!product || !isInStock || quantity < 1) return;

  // A variant is required only when the product has variants.
  if (variants.length > 0 && !selectedVariant) return;

  const attributes = selectedVariant
    ? getAttributes(selectedVariant)
    : {};

  const productId = product._id || product.id;

  // Identify each product + variant combination uniquely.
  const variantKey = selectedVariant
    ? selectedVariant._id ||
      JSON.stringify(
        Object.entries(attributes).sort(([a], [b]) =>
          a.localeCompare(b)
        )
      )
    : "default";

  const cartItem = {
    cartItemId: `${productId}-${variantKey}`,

    product: {
      ...product,
      images: activeImage
        ? [activeImage]
        : product.images || [],
    },

    variant: attributes,

    price:
      selectedVariant?.price || product.price,

    stock: availableStock,
    quantity,
  };

  dispatch(addItems(cartItem));
  setShowCartMessage(true);

setTimeout(() => {
  setShowCartMessage(false);
}, 3000);

};

  // Image navigation
  const changeImage = (direction) => {
    if (!validImages.length) return;

    setSelectedImage((current) =>
      (current + direction + validImages.length) % validImages.length
    );
  };

  // Image loading error
  const handleImageError = (imageUrl) => {
    console.error("Image failed to load:", imageUrl);

    setFailedImages((current) =>
      current.includes(imageUrl) ? current : [...current, imageUrl]
    );

    setSelectedImage(0);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F3ED] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#D9CBB9] border-t-[#6B5037] rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#F7F3ED] flex flex-col items-center justify-center text-[#30271F]">
        <p className="font-serif text-xl">
          {error || "Product not found."}
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 px-6 py-3 rounded-xl bg-[#30271F] text-white text-sm"
        >
          Back to Collection
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8F4EE] via-[#F5F0E9] to-[#EAE0D4] text-[#30271F]">

      <main className="max-w-[1180px] mx-auto px-4 sm:px-5 lg:px-6 py-4">

        <div className="rounded-[22px] border border-white/80 bg-[#FBF8F3]/90 shadow-[0_12px_32px_rgba(77,56,35,0.10)] p-4 sm:p-5 lg:p-6">

          <button
            onClick={() => navigate("/")}
            className="text-xs tracking-wide text-[#817366] hover:text-[#30271F] transition mb-6"
          >
            ← Back to Collection
          </button>

          {/* EQUAL HEIGHT GALLERY AND PRODUCT DETAILS */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-stretch gap-7 lg:gap-10">

            {/* IMAGE GALLERY */}
           
{/* IMAGE GALLERY */}
<section className="min-w-0">

  <div
    className={`grid h-[540px] gap-3 ${
      validImages.length > 1
        ? "grid-cols-[76px_minmax(0,1fr)]"
        : "grid-cols-1"
    }`}
  >

    {/* THUMBNAILS */}
    {validImages.length > 1 && (
      <div className="flex flex-col gap-3 overflow-y-auto">
        {validImages.slice(0, 5).map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(index)}
            className={`w-full h-[112px] flex-none overflow-hidden rounded-xl border transition ${
              activeImageIndex === index
                ? "border-[#6B5037] ring-1 ring-[#6B5037]/20"
                : "border-[#E6DCD0] hover:border-[#A58B70]"
            }`}
          >
            <img
              src={image}
              alt={`${product.title} view ${index + 1}`}
              loading="lazy"
              onError={() => handleImageError(image)}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    )}

    {/* MAIN IMAGE */}
    <div className="relative w-full h-full overflow-hidden rounded-[20px] bg-[#E9E0D6] shadow-[0_8px_22px_rgba(64,45,27,0.12)]">

      {activeImage ? (
        <img
          key={activeImage}
          src={activeImage}
          alt={product.title}
          onError={() => handleImageError(activeImage)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-[#A89580]">
          <span className="material-symbols-outlined text-5xl">
            image
          </span>
          <p className="text-xs mt-2">Image unavailable</p>
        </div>
      )}

      {validImages.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => changeImage(-1)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FBF8F3]/90 text-[#30271F] shadow-sm hover:bg-white transition"
          >
            ←
          </button>

          <button
            type="button"
            onClick={() => changeImage(1)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FBF8F3]/90 text-[#30271F] shadow-sm hover:bg-white transition"
          >
            →
          </button>
        </>
      )}
    </div>
  </div>
</section>


            {/* PRODUCT INFORMATION */}
            <section className="h-full rounded-[20px] bg-gradient-to-br from-white/95 to-[#F1E9DF]/90 border border-white/80 shadow-[0_8px_24px_rgba(77,56,35,0.07)] p-4 sm:p-5 lg:p-5">

              <p className="text-[10px] uppercase tracking-[0.25em] text-[#987447] mb-3">
                {product.category || "Snitch Collection"}
              </p>

              <h1 className="font-serif text-3xl sm:text-[34px] leading-tight text-[#30271F]">
                {product.title}
              </h1>

              {product.seller && (
                <p className="text-xs text-[#8A7B6B] mt-2">
                  By{" "}
                  {product.seller.fullname ||
                    product.seller.name ||
                    product.seller.email ||
                    "Snitch Seller"}
                </p>
              )}

              <p className="font-serif text-2xl mt-4 text-[#30271F]">
                {formatPrice(displayedPrice)}
              </p>

              <p className="text-sm leading-6 text-[#81766A] mt-3">
                {product.description ||
                  "A considered piece from the Snitch collection."}
              </p>

              <div className="h-px bg-[#DED3C6] my-5" />

              {/* VARIANTS */}
              {variants.length > 0 && (
                <div className="space-y-5">

                  {/* COLOR */}
                  {colorOptions.length > 0 && (
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.15em]">
                          Color
                        </p>

                        <span className="text-xs text-[#81766A]">
                          {selectedColor}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {colorOptions.map((color) => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => handleColorChange(color)}
                            className={`px-4 py-2 rounded-xl border text-xs transition ${
                              selectedColor === color
                                ? "border-[#30271F] bg-[#E9DFD3] text-[#30271F]"
                                : "border-[#DED3C6] bg-white/60 text-[#81766A] hover:border-[#987447]"
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SIZE */}
                  {sizeOptions.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] mb-3">
                        Select Size
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {sizeOptions.map((size) => {
                          const sizeVariant = colorVariants.find(
                            (variant) =>
                              getAttributes(variant).size === size
                          );

                          const outOfStock =
                            !sizeVariant ||
                            Number(sizeVariant.stock) <= 0;

                          return (
                            <button
                              key={size}
                              type="button"
                              disabled={outOfStock}
                              onClick={() => setSelectedSize(size)}
                              className={`min-w-[54px] h-10 px-3 rounded-xl border text-xs transition ${
                                selectedSize === size
                                  ? "border-[#30271F] bg-[#30271F] text-white"
                                  : "border-[#DED3C6] bg-white/60 text-[#514538] hover:border-[#987447]"
                              } disabled:opacity-30 disabled:cursor-not-allowed`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="h-px bg-[#DED3C6] my-5" />

              {/* QUANTITY AND STOCK */}
              <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] mb-3">
                    Quantity
                  </p>

                  <div className="inline-flex items-center bg-white/70 border border-[#DED3C6] rounded-xl overflow-hidden">

                    <button
                      type="button"
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="w-10 h-9 text-[#514538] hover:bg-[#EDE5DB] disabled:opacity-30"
                    >
                      −
                    </button>

                    <span className="w-9 text-center text-sm">
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleQuantityChange(1)}
                     disabled={(variants.length > 0 && !selectedVariant) || !isInStock}
                      className="w-10 h-9 text-[#514538] hover:bg-[#EDE5DB] disabled:opacity-30"
                    >
                      +
                    </button>

                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isInStock ? "bg-emerald-600" : "bg-red-500"
                    }`}
                  />

                  <span className="text-[#81766A]">
                    {isInStock
                      ? `In Stock (${availableStock})`
                      : "Out of Stock"}
                  </span>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex gap-3 mt-6">

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!selectedVariant || !isInStock}
                  className="flex-1 h-12 rounded-xl bg-[#30271F] text-white text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#49392B] transition-colors disabled:bg-[#B7AEA5] disabled:cursor-not-allowed"
                >
                  {isInStock ? "Add to Cart" : "Out of Stock"}
                </button>

                <button
                  type="button"
                  onClick={() => setIsWishlisted((current) => !current)}
                  aria-label="Toggle wishlist"
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition ${
                    isWishlisted
                      ? "border-[#987447] bg-[#EDE2D5] text-[#805C39]"
                      : "border-[#DED3C6] bg-white/70 text-[#30271F] hover:bg-[#F0E8DE]"
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">
                    {isWishlisted ? "favorite" : "favorite_border"}
                  </span>
                </button>

              </div>

              {/* BENEFITS */}
              <div className="grid grid-cols-3 gap-3 border-t border-[#DED3C6] mt-6 pt-5">

                <div className="text-center">
                  <span className="material-symbols-outlined text-xl text-[#806344]">
                    local_shipping
                  </span>
                  <p className="text-[10px] font-medium mt-1">Shipping</p>
                  <p className="text-[9px] text-[#8A7B6B] mt-1">
                    Easy delivery
                  </p>
                </div>

                <div className="text-center border-x border-[#DED3C6]">
                  <span className="material-symbols-outlined text-xl text-[#806344]">
                    verified_user
                  </span>
                  <p className="text-[10px] font-medium mt-1">Authentic</p>
                  <p className="text-[9px] text-[#8A7B6B] mt-1">
                    Genuine product
                  </p>
                </div>

                <div className="text-center">
                  <span className="material-symbols-outlined text-xl text-[#806344]">
                    keyboard_return
                  </span>
                  <p className="text-[10px] font-medium mt-1">Easy Returns</p>
                  <p className="text-[9px] text-[#8A7B6B] mt-1">
                    Hassle-free
                  </p>
                </div>

              </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
