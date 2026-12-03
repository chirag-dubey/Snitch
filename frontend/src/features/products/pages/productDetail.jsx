
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProduct.js";

const getAttributes = (variant) => {
  if (!variant?.attributes) return {};

  // Mongoose Map is normally serialized as a plain object in JSON.
  return variant.attributes instanceof Map
    ? Object.fromEntries(variant.attributes)
    : variant.attributes;
};

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { handleGetProductById } = useProduct();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Fetch product
  useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await handleGetProductById(productId);

        if (active) {
          setProduct(data);
        }
      } catch (err) {
        console.error(err);
        if (active) {
          setError("Product not found or could not be loaded.");
        }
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

  // Extract unique colors from variants
  const colorOptions = useMemo(() => {
    const colors = variants
      .map((variant) => getAttributes(variant).color)
      .filter(Boolean);

    return [...new Set(colors)];
  }, [variants]);

  // Set initial color and size after product loads
  useEffect(() => {
    if (!product) return;

    if (colorOptions.length > 0) {
      const firstColor = colorOptions[0];
      setSelectedColor(firstColor);

      const firstVariant = variants.find(
        (variant) =>
          getAttributes(variant).color === firstColor
      );

      setSelectedSize(
        getAttributes(firstVariant).size || ""
      );
    } else if (variants.length > 0) {
      setSelectedColor("");
      setSelectedSize(
        getAttributes(variants[0]).size || ""
      );
    } else {
      setSelectedColor("");
      setSelectedSize("");
    }

    setSelectedImage(0);
    setQuantity(1);
  }, [product, colorOptions, variants]);

  // Variants available for selected color
  const colorVariants = useMemo(() => {
    if (!selectedColor) return variants;

    return variants.filter(
      (variant) =>
        getAttributes(variant).color === selectedColor
    );
  }, [variants, selectedColor]);

  // Available sizes for selected color
  const sizeOptions = useMemo(() => {
    return colorVariants
      .map((variant) => getAttributes(variant).size)
      .filter(Boolean);
  }, [colorVariants]);

  // Find exact color + size combination
  const selectedVariant = useMemo(() => {
    if (variants.length === 0) return null;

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

  // Use selected variant images; otherwise use parent images
  const images = useMemo(() => {
    const variantImages = selectedVariant?.images
      ?.map((image) => image?.url || image)
      .filter(Boolean);

    if (variantImages?.length > 0) return variantImages;

    const productImages = product?.images
      ?.map((image) => image?.url || image)
      .filter(Boolean);

    if (productImages?.length > 0) return productImages;

    return product?.image?.url ? [product.image.url] : [];
  }, [product, selectedVariant]);

  // Reset gallery and quantity when variant changes
  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
  }, [selectedVariant]);

  const displayedPrice =
    selectedVariant?.price?.amount ??
    product?.price?.amount ??
    0;

  const currency =
    selectedVariant?.price?.currency ||
    product?.price?.currency ||
    "INR";

  const availableStock =
    selectedVariant?.stock ?? 0;

  const hasVariants = variants.length > 0;

  const formatPrice = (amount) => {
    if (currency === "INR") {
      return `₹${Number(amount).toLocaleString("en-IN")}`;
    }

    return `${currency} ${Number(amount).toLocaleString()}`;
  };

  const handleColorChange = (color) => {
    setSelectedColor(color);

    const firstAvailableVariant = variants.find(
      (variant) =>
        getAttributes(variant).color === color
    );

    setSelectedSize(
      getAttributes(firstAvailableVariant).size || ""
    );
  };

  const handleQuantityChange = (change) => {
    setQuantity((current) => {
      const next = current + change;

      if (next < 1 || next > availableStock) {
        return current;
      }

      return next;
    });
  };

  const handleAddToCart = () => {
    // Cart integration will be connected using your existing cart API.
    console.log("Selected product:", product);
    console.log("Selected variant:", selectedVariant);
    console.log("Quantity:", quantity);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
        <div className="w-8 h-8 border-t-2 border-[#C5B99F] rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-zinc-200 flex flex-col items-center justify-center px-6">
        <p className="font-serif text-xl">
          {error || "Product not found."}
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-6 border border-[#C5B99F]/50 text-[#C5B99F] px-6 py-3 text-xs uppercase tracking-widest rounded-sm"
        >
          Back to Collection
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#E8E2D7] selection:bg-[#C5B99F]/30">

      <main className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14">

        {/* Breadcrumb */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 hover:text-[#C5B99F] transition"
          >
            ← Back to collection
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16">

          {/* LEFT: Product Gallery */}
          <section className="flex flex-col gap-4">

            <div className="relative aspect-[4/5] max-h-[760px] w-full overflow-hidden rounded-md bg-[#151515] border border-white/[0.06]">

              {images.length > 0 ? (
                <img
                  src={images[selectedImage]}
                  alt={product.title}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              ) : (
                <div className="h-full flex items-center justify-center text-zinc-600">
                  <span className="material-symbols-outlined text-5xl">
                    image
                  </span>
                </div>
              )}

              {selectedVariant && (
                <div className="absolute bottom-4 left-4 bg-black/65 backdrop-blur-md border border-white/10 px-3 py-2 rounded-sm">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5B99F]">
                    Selected
                  </p>
                  <p className="text-xs mt-1">
                    {[selectedColor, selectedSize].filter(Boolean).join(" / ")}
                  </p>
                </div>
              )}
            </div>

            {/* Image thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(index)}
                    className={`w-[76px] sm:w-[88px] aspect-[3/4] flex-shrink-0 overflow-hidden rounded-sm border transition ${
                      selectedImage === index
                        ? "border-[#C5B99F]"
                        : "border-white/10 hover:border-white/40"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Product view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

          </section>

          {/* RIGHT: Product Information */}
          <section className="flex flex-col pt-2 lg:pt-8">

            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C5B99F] mb-4">
              {product.category || "The Snitch Collection"}
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.2] text-[#E8E2D7]">
              {product.title}
            </h1>

            <p className="text-2xl font-light text-[#C5B99F] mt-5">
              {formatPrice(displayedPrice)}
            </p>

            <div className="h-px bg-white/10 my-7" />

            {/* Description */}
            <div>
              <p className="text-[9px] uppercase tracking-[0.25em] text-zinc-500 mb-3">
                About this piece
              </p>

              <p className="text-sm leading-7 text-zinc-400 font-light">
                {product.description ||
                  "A considered piece from the Snitch collection."}
              </p>
            </div>

            {/* Color selection */}
            {colorOptions.length > 0 && (
              <div className="mt-9">

                <div className="flex justify-between items-center mb-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Color
                  </p>

                  <p className="text-xs text-[#C5B99F]">
                    {selectedColor}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => handleColorChange(color)}
                      className={`px-5 py-3 min-w-[80px] text-xs rounded-sm border transition-all duration-300 ${
                        selectedColor === color
                          ? "border-[#C5B99F] bg-[#C5B99F]/10 text-[#E8E2D7]"
                          : "border-white/15 text-zinc-400 hover:border-[#C5B99F]/60"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size selection */}
            {sizeOptions.length > 0 && (
              <div className="mt-8">

                <div className="flex justify-between items-center mb-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Select size
                  </p>

                  <button className="text-[10px] text-zinc-500 underline underline-offset-4 hover:text-[#C5B99F]">
                    Size guide
                  </button>
                </div>

                <div className="flex flex-wrap gap-3">
                  {sizeOptions.map((size) => {
                    const sizeVariant = colorVariants.find(
                      (variant) =>
                        getAttributes(variant).size === size
                    );

                    const isOutOfStock =
                      !sizeVariant || Number(sizeVariant.stock) <= 0;

                    return (
                      <button
                        key={size}
                        disabled={isOutOfStock}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-sm border text-xs transition ${
                          selectedSize === size
                            ? "border-[#C5B99F] bg-[#C5B99F] text-[#111]"
                            : "border-white/15 text-zinc-300 hover:border-[#C5B99F]"
                        } disabled:opacity-30 disabled:cursor-not-allowed`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Stock */}
            <div className="mt-7 flex items-center gap-2">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  availableStock > 0 ? "bg-emerald-500" : "bg-red-500"
                }`}
              />

              <p className="text-[10px] uppercase tracking-[0.15em] text-zinc-400">
                {hasVariants
                  ? availableStock > 0
                    ? `${availableStock} pieces available`
                    : "Currently out of stock"
                  : "Select a variant"}
              </p>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 mb-4">
                Quantity
              </p>

              <div className="inline-flex items-center border border-white/15 rounded-sm">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="w-12 h-11 text-zinc-300 hover:text-[#C5B99F] disabled:opacity-30"
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="w-12 text-center text-sm">
                  {quantity}
                </span>

                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={!selectedVariant || quantity >= availableStock}
                  className="w-12 h-11 text-zinc-300 hover:text-[#C5B99F] disabled:opacity-30"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              disabled={
                !selectedVariant ||
                availableStock <= 0 ||
                quantity > availableStock
              }
              className="w-full mt-9 py-4 bg-[#C5B99F] text-[#15130F] text-[10px] uppercase tracking-[0.25em] font-semibold rounded-sm hover:bg-[#D9CEB8] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {availableStock > 0
                ? "Add to cart"
                : "Out of stock"}
            </button>

            {/* Seller */}
            {product.seller && (
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                  Listed by
                </p>

                <p className="text-sm text-zinc-300 mt-2">
                  {product.seller.fullname ||
                    product.seller.name ||
                    product.seller.email ||
                    "Snitch Seller"}
                </p>
              </div>
            )}

            {/* Footer note */}
            <div className="mt-8 flex items-center gap-2 text-zinc-500">
              <span className="material-symbols-outlined text-sm">
                verified
              </span>
              <span className="text-[9px] uppercase tracking-[0.15em]">
                Authenticated by Snitch
              </span>
            </div>

          </section>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
