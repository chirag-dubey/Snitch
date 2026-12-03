
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";

const SellerProductVariant = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { handleCreateProductVariant } = useProduct();

  const [formData, setFormData] = useState({
    color: "",
    size: "",
    price: "",
    stock: "",
  });

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Generate temporary image previews
  useEffect(() => {
    const urls = images.map((image) =>
      URL.createObjectURL(image)
    );

    setImagePreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Handle form inputs
  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Add images (maximum 5, but fewer are allowed)
  const addImages = (files) => {
    const selectedFiles = Array.from(files);
    const validImages = selectedFiles.filter((file) =>
      file.type.startsWith("image/")
    );

    if (validImages.length !== selectedFiles.length) {
      alert("Please select valid image files only.");
    }

    setImages((prev) => {
      const remainingSlots = 5 - prev.length;

      if (validImages.length > remainingSlots) {
        alert("You can upload a maximum of 5 images.");
      }

      return [
        ...prev,
        ...validImages.slice(0, remainingSlots),
      ];
    });
  };

  const handleImageChange = (e) => {
    addImages(e.target.files);
    e.target.value = "";
  };

  // Drag and drop
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    addImages(e.dataTransfer.files);
  };

  // Remove selected image
  const handleRemoveImage = (index) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Submit variant
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.color.trim() ||
      !formData.size.trim() ||
      formData.price === "" ||
      formData.stock === ""
    ) {
      alert("Please fill all variant details.");
      return;
    }

    if (
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) <= 0 ||
      !Number.isInteger(Number(formData.stock)) ||
      Number(formData.stock) < 0
    ) {
      alert("Enter a valid price and stock quantity.");
      return;
    }

    try {
      setIsSubmitting(true);

      const variantData = new FormData();

      variantData.append(
        "attributes",
        JSON.stringify({
          color: formData.color.trim(),
          size: formData.size.trim(),
        })
      );

      variantData.append("priceAmount", formData.price);
      variantData.append("currency", "INR");
      variantData.append("stock", formData.stock);

      // Images are optional
      images.forEach((image) => {
        variantData.append("images", image);
      });

      await handleCreateProductVariant(
        productId,
        variantData
      );

      alert("Variant created successfully!");

      navigate(`/seller/product/${productId}`);

    } catch (error) {
      console.error("Failed to create variant:", error);

      alert(
        error.response?.data?.message ||
        "Failed to create variant."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#090909] text-[#F2E9DC] antialiased">

      <main className="w-full max-w-[920px] mx-auto px-5 sm:px-8 py-8 sm:py-10">

        {/* Back to product */}
        <button
          type="button"
          onClick={() =>
            navigate(`/seller/product/${productId}`)
          }
          className="flex items-center gap-3 text-sm text-[#B8AA98] hover:text-white transition-colors mb-8"
        >
          <span className="text-xl">‹</span>
          Back to Product
        </button>

        {/* Page heading */}
        <section className="mb-9">
          <h1 className="font-serif italic text-4xl sm:text-5xl tracking-tight">
            Add Variant
          </h1>

          <p className="text-[#A9A29A] mt-3 text-sm sm:text-base">
            Add a product variant with its images, color, size, price and stock.
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-7"
        >

          {/* IMAGE UPLOAD */}
          <section className="flex flex-col gap-4">

            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl sm:text-2xl">
                Variant Images
              </h2>

              <span className="text-xs sm:text-sm text-[#B8AA98]">
                {images.length} / 5 Images
              </span>
            </div>

            {/* Upload dropzone */}
            {images.length < 5 && (
              <label
                htmlFor="variantImages"
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`min-h-[155px] sm:min-h-[170px] rounded-xl border border-dashed flex flex-col items-center justify-center text-center p-5 cursor-pointer transition-all ${
                  isDragging
                    ? "border-[#E1D0B5] bg-[#E1D0B5]/10"
                    : "border-[#766B5D] hover:border-[#D5C1A1] hover:bg-white/[0.02]"
                }`}
              >
                <input
                  id="variantImages"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />

                <svg
                  viewBox="0 0 48 48"
                  className="w-11 h-11 mb-3 text-[#D5C1A1]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect
                    x="5"
                    y="7"
                    width="34"
                    height="29"
                    rx="4"
                  />
                  <circle cx="15" cy="17" r="3" />
                  <path d="M7 32l10-10 7 7 7-8 7 7" />
                  <path d="M39 33v12M33 39h12" />
                </svg>

                <h3 className="font-serif text-xl sm:text-2xl">
                  Upload Variant Images
                </h3>

                <p className="text-sm text-[#B8AA98] mt-2">
                  Drag & drop or click to browse
                </p>

                <p className="text-xs text-[#81796F] mt-3">
                  JPG, PNG, WEBP · Up to 5 images
                </p>
              </label>
            )}

            {/* Image thumbnails */}
            <div className="grid grid-cols-5 gap-2 sm:gap-3">

              {images.map((image, index) => (
                <div
                  key={`${image.name}-${index}`}
                  className="relative aspect-square max-h-[115px] rounded-lg overflow-hidden border border-[#51483D]"
                >
                  <img
                    src={imagePreviews[index]}
                    alt={`Variant image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    aria-label="Remove image"
                    className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/85 text-white hover:bg-red-600 transition-colors"
                  >
                    ×
                  </button>
                </div>
              ))}

              {Array.from({
                length: 5 - images.length,
              }).map((_, index) => (
                <label
                  key={`empty-${index}`}
                  htmlFor="variantImages"
                  className="aspect-square max-h-[115px] rounded-lg border border-dashed border-[#51483D] flex items-center justify-center cursor-pointer hover:border-[#D5C1A1] transition-colors"
                >
                  <span className="text-2xl sm:text-3xl font-light text-[#A89579]">
                    +
                  </span>
                </label>
              ))}

            </div>
          </section>

          {/* COLOR AND SIZE */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">

            {/* Color */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="color"
                className="font-serif text-xl"
              >
                Color
              </label>

              <input
                id="color"
                type="text"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g. Black, Navy Blue, Olive"
                className="w-full bg-transparent border border-[#655B50] rounded-lg px-4 py-3 text-sm sm:text-base text-[#F2E9DC] placeholder:text-[#77716B] outline-none focus:border-[#D5C1A1] transition-colors"
              />
            </div>

            {/* Size */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="size"
                className="font-serif text-xl"
              >
                Size
              </label>

              <input
                id="size"
                type="text"
                value={formData.size}
                onChange={handleChange}
                placeholder="e.g. S, M, L, XL"
                className="w-full bg-transparent border border-[#655B50] rounded-lg px-4 py-3 text-sm sm:text-base text-[#F2E9DC] placeholder:text-[#77716B] outline-none focus:border-[#D5C1A1] transition-colors"
              />
            </div>

            {/* Price */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="price"
                className="font-serif text-xl"
              >
                Price (INR)
              </label>

              <div className="flex items-center border border-[#655B50] rounded-lg px-4 focus-within:border-[#D5C1A1] transition-colors">
                <span className="text-base mr-3">₹</span>

                <input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g. 1,299"
                  className="w-full bg-transparent py-3 text-sm sm:text-base outline-none placeholder:text-[#77716B]"
                />
              </div>
            </div>

            {/* Stock */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="stock"
                className="font-serif text-xl"
              >
                Stock
              </label>

              <input
                id="stock"
                type="number"
                min="0"
                step="1"
                value={formData.stock}
                onChange={handleChange}
                placeholder="e.g. 10"
                className="w-full bg-transparent border border-[#655B50] rounded-lg px-4 py-3 text-sm sm:text-base text-[#F2E9DC] placeholder:text-[#77716B] outline-none focus:border-[#D5C1A1] transition-colors"
              />
            </div>

          </section>

          {/* VARIANT PREVIEW */}
          <section className="border border-[#51483D] rounded-xl p-5 sm:p-6 bg-[#111111]">

            <p className="text-xs tracking-[0.22em] uppercase text-[#D5C1A1] mb-5">
              Variant Preview
            </p>

            <div className="flex items-center gap-5">

              {images.length > 0 ? (
                <img
                  src={imagePreviews[0]}
                  alt="Variant preview"
                  className="w-24 h-28 sm:w-28 sm:h-32 object-cover rounded-lg border border-[#51483D]"
                />
              ) : (
                <div className="w-24 h-28 sm:w-28 sm:h-32 rounded-lg border border-dashed border-[#51483D] flex items-center justify-center">
                  <span className="text-[#897D6D] text-xs">
                    No image
                  </span>
                </div>
              )}

              <div className="border-l border-[#655B50] pl-5 min-w-0">
                <h3 className="font-serif text-xl sm:text-2xl break-words">
                  {formData.color || "Color"}
                  {" / "}
                  {formData.size || "Size"}
                </h3>

                <p className="text-[#B8AA98] mt-2 text-sm">
                  ₹{formData.price || "0"}
                  <span className="mx-2">·</span>
                  {formData.stock || "0"} pieces available
                </p>
              </div>

            </div>
          </section>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#E1D0B5] text-[#111111] rounded-lg py-4 font-medium tracking-[0.2em] text-xs sm:text-sm hover:bg-[#F0E4D1] transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting
              ? "ADDING VARIANT..."
              : "ADD VARIANT  →"}
          </button>

        </form>
      </main>
    </div>
  );
};

export default SellerProductVariant;
