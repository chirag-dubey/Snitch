import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProduct } from "../products/hooks/useProduct";

const CreateProduct = () => {
  const navigate = useNavigate();
  const { handleCreateProduct } = useProduct();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Create preview URLs whenever images change
  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file));

    setPreviewImages(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Image selection
  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (selectedFiles.length === 0) return;

    const validImages = selectedFiles.filter((file) =>
      file.type.startsWith("image/")
    );

    const combinedImages = [...images, ...validImages].slice(0, 5);

    setImages(combinedImages);

    // Allow selecting the same file again
    e.target.value = "";
  };

  // Remove selected image
  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Please enter a product title.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter a product description.");
      return;
    }

    if (!price || Number(price) <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    if (images.length === 0) {
      setError("Please select at least one product image.");
      return;
    }

    try {
      setIsSubmitting(true);

      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("price", price);
      formData.append("currency", "INR");

      images.forEach((image) => {
        formData.append("images", image);
      });

      await handleCreateProduct(formData);

      navigate("/seller/dashboard");
    } catch (error) {
      console.error("Create product error:", error);

      setError(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to create product."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative bg-black text-zinc-100 antialiased min-h-screen selection:bg-[#D4AF37]/30 font-sans overflow-hidden">

      {/* Background Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-black to-black opacity-80"></div>

      {/* Top App Bar */}
      <header className="relative z-50 w-full top-0 bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="flex justify-between items-center px-6 h-20 w-full max-w-[600px] mx-auto">

          {/* Back */}
          <button
            type="button"
            aria-label="Go back"
            onClick={() => navigate("/seller/dashboard")}
            className="text-zinc-500 hover:text-[#D4AF37] transition-all duration-300 rounded-full p-2 -ml-2 active:scale-90 flex items-center justify-center"
          >
            <span className="material-symbols-outlined font-light">
              arrow_back
            </span>
          </button>

          {/* Heading */}
          <div className="flex flex-col items-center">
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]/70 mb-1">
              Boutique
            </span>

            <h1 className="font-serif text-2xl italic font-light text-zinc-100 tracking-wide">
              Create Product
            </h1>
          </div>

          {/* Publish */}
          <button
            type="submit"
            form="createProductForm"
            disabled={isSubmitting}
            className="border border-[#D4AF37]/50 text-[#D4AF37] font-medium text-xs tracking-wider uppercase hover:bg-[#D4AF37] hover:text-black transition-all duration-500 px-5 py-2 -mr-2 rounded-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Publishing..." : "Publish"}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-10 w-full max-w-[600px] mx-auto px-6 py-12 pb-32">

        <form
          id="createProductForm"
          onSubmit={handleSubmit}
          className="flex flex-col gap-12"
        >

          {/* ================= IMAGE SECTION ================= */}

          <section className="flex flex-col gap-6">

            <div className="flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-zinc-800"></div>

              <h2 className="font-medium text-[10px] text-[#D4AF37] uppercase tracking-[0.2em]">
                Imagery
              </h2>

              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-zinc-800"></div>
            </div>

            {/* Image previews */}
            {previewImages.length > 0 && (
              <div className="grid grid-cols-2 gap-4">

                {previewImages.map((image, index) => (
                  <div
                    key={image}
                    className="relative aspect-[3/4] rounded-sm overflow-hidden border border-zinc-800 bg-zinc-900 group"
                  >
                    <img
                      src={image}
                      alt={`Product preview ${index + 1}`}
                      className="w-full h-full object-cover"
                    />

                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 backdrop-blur-md text-white flex items-center justify-center hover:bg-red-500 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        close
                      </span>
                    </button>

                    {/* Image number */}
                    <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/70 backdrop-blur-md text-[10px] text-[#D4AF37] tracking-wider">
                      {index + 1}
                    </div>
                  </div>
                ))}

              </div>
            )}

            {/* Upload box */}
            {images.length < 5 && (
              <label className="relative w-full rounded-sm border border-zinc-800 bg-zinc-900/30 backdrop-blur-sm hover:bg-zinc-900/80 hover:border-[#D4AF37]/40 transition-all duration-500 cursor-pointer overflow-hidden group">

                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#D4AF37]/5 to-transparent group-hover:animate-[shimmer_1.5s_infinite]"></div>

                <div className="flex flex-col items-center justify-center py-12 px-6 text-center relative z-10">

                  <div className="w-16 h-16 rounded-full bg-black/50 border border-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#D4AF37] transition-all duration-700">

                    <span
                      className="material-symbols-outlined text-[#D4AF37]/70 group-hover:text-[#D4AF37] text-3xl font-light"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                    >
                      photo_camera
                    </span>

                  </div>

                  <span className="font-serif italic text-lg text-zinc-300 tracking-wide mb-2">
                    {images.length === 0
                      ? "Select masterpiece"
                      : "Add another image"}
                  </span>

                  <span className="font-sans font-light text-xs text-zinc-600 uppercase tracking-wider">
                    {images.length}/5 images selected
                  </span>

                </div>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                />

              </label>
            )}

          </section>


          {/* ================= PRODUCT DETAILS ================= */}

          <section className="flex flex-col gap-10">

            <div className="flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-zinc-800"></div>

              <h2 className="font-medium text-[10px] text-[#D4AF37] uppercase tracking-[0.2em]">
                Details
              </h2>

              <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-zinc-800"></div>
            </div>


            {/* Title */}
            <div className="relative group">

              <input
                id="product-title"
                type="text"
                placeholder=" "
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="peer w-full bg-transparent border-0 border-b border-zinc-800 px-2 py-4 font-serif text-xl text-zinc-100 placeholder-transparent focus:border-[#D4AF37] focus:ring-0 outline-none transition-all duration-500"
              />

              <label
                htmlFor="product-title"
                className="absolute left-2 -top-3.5 text-[10px] text-[#D4AF37] uppercase tracking-widest transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-placeholder-shown:font-serif peer-placeholder-shown:italic peer-placeholder-shown:tracking-normal peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-[#D4AF37] peer-focus:font-sans peer-focus:not-italic peer-focus:tracking-widest"
              >
                Nomenclature
              </label>

            </div>


            {/* Description */}
            <div className="relative group mt-4">

              <textarea
                id="product-description"
                placeholder=" "
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="peer w-full bg-transparent border-0 border-b border-zinc-800 px-2 py-4 font-sans font-light text-sm text-zinc-300 placeholder-transparent focus:border-[#D4AF37] focus:ring-0 outline-none transition-all duration-500 resize-none leading-relaxed"
              />

              <label
                htmlFor="product-description"
                className="absolute left-2 -top-3.5 text-[10px] text-[#D4AF37] uppercase tracking-widest transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-placeholder-shown:font-serif peer-placeholder-shown:italic peer-placeholder-shown:tracking-normal peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-[#D4AF37] peer-focus:font-sans peer-focus:not-italic peer-focus:tracking-widest"
              >
                The Narrative
              </label>

            </div>


            {/* ================= PRICE ================= */}

            <div className="grid grid-cols-12 gap-8 mt-4">

              {/* Price */}
              <div className="col-span-7 relative group">

                <input
                  id="price-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder=" "
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="peer w-full bg-transparent border-0 border-b border-zinc-800 px-2 py-4 font-sans font-light text-lg text-zinc-100 placeholder-transparent focus:border-[#D4AF37] focus:ring-0 outline-none transition-all duration-500"
                />

                <label
                  htmlFor="price-amount"
                  className="absolute left-2 -top-3.5 text-[10px] text-[#D4AF37] uppercase tracking-widest transition-all duration-300 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-placeholder-shown:font-serif peer-placeholder-shown:italic peer-placeholder-shown:tracking-normal peer-focus:-top-3.5 peer-focus:text-[10px] peer-focus:text-[#D4AF37] peer-focus:font-sans peer-focus:not-italic peer-focus:tracking-widest"
                >
                  Price
                </label>

              </div>


              {/* Currency */}
              <div className="col-span-5 relative group">

                <div className="w-full border-b border-zinc-800 px-2 py-4 text-base text-zinc-300">
                  INR
                </div>

                <label className="absolute left-2 -top-3.5 text-[10px] text-[#D4AF37] uppercase tracking-widest">
                  Currency
                </label>

              </div>

            </div>


            {/* Error */}
            {error && (
              <div className="border border-red-500/30 bg-red-500/10 text-red-400 px-4 py-3 rounded-sm text-sm">
                {error}
              </div>
            )}

          </section>

        </form>
      </main>


      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes shimmer {
              100% {
                transform: translateX(100%);
              }
            }

            input::-webkit-outer-spin-button,
            input::-webkit-inner-spin-button {
              -webkit-appearance: none;
              margin: 0;
            }

            input[type=number] {
              -moz-appearance: textfield;
            }
          `,
        }}
      />

    </div>
  );
};

export default CreateProduct;