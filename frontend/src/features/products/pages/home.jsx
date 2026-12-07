
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";

const normalizeProduct = (product, index) => ({
  id: product._id || product.id || `product-${index}`,
  title: product.title || "Untitled product",
  description: product.description || "",
  price: product.price?.amount || "0",
  currency: product.price?.currency || "INR",
  image: product.images?.[0]?.url || product.image?.url || "",
});

const Home = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const products =
    useSelector((state) =>
      user?.role === "seller"
        ? state.product.sellerProducts
        : state.product.products
    ) || [];

  const {
    handleGetAllProducts,
    handleGetSellerProducts,
  } = useProduct();

  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(10);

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

  const displayProducts = products.map(normalizeProduct);
  const visibleProducts = displayProducts.slice(0, visibleCount);

  // Keep the existing first-product hero image.
  const heroImage = displayProducts[0]?.image;

  const openProduct = (productId) => {
    if (user) {
      navigate(`/product/${productId}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#FFFFFF",
        color: "#30271F",
      }}
    >
      {/* HERO SECTION */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-6">
        <div
          className="grid grid-cols-1 md:grid-cols-2 h-auto md:h-[320px] lg:h-[360px] rounded-sm overflow-hidden"
          style={{ backgroundColor: "#FAF7F2" }}
        >
          {/* HERO CONTENT */}
          <div className="flex flex-col justify-center items-start px-8 md:px-12 lg:px-16 py-10 md:py-6">
            <p className="text-[10px] tracking-[0.25em] text-[#987447] mb-5">
              THE PREMIUM EDIT
            </p>

            <h1 className="font-serif italic text-4xl md:text-5xl lg:text-[54px] leading-[1.1] mb-5 text-[#30271F]">
              Elegance in
              <br />
              every detail.
            </h1>

            <p className="text-sm leading-6 text-[#81766A] max-w-md mb-6">
              A curated collection of timeless silhouettes and modern
              essentials. Discover style that speaks for itself.
            </p>

            <button
              onClick={() =>
                document.getElementById("catalogue")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="px-7 py-3 text-sm transition"
              style={{
                backgroundColor: "#30271F",
                color: "#FFFFFF",
              }}
            >
              Shop Collection →
            </button>
          </div>

          {/* EXISTING HERO IMAGE - NOT REPLACED */}
          <div
            className="h-[260px] md:h-full overflow-hidden"
            style={{ backgroundColor: "#EAE2D8" }}
          >
            {heroImage ? (
              <img
                src={heroImage}
                alt="Featured collection"
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="h-full flex items-center justify-center text-[#987447]">
                <span className="material-symbols-outlined text-6xl">
                  image
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PRODUCT CATALOGUE */}
      <section
        id="catalogue"
        className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 pb-20"
        style={{ backgroundColor: "#FFFFFF" }}
      >
        {/* HEADING */}
        <div className="flex items-center gap-8 mb-8">
          <h2 className="font-serif text-3xl whitespace-nowrap text-[#30271F]">
            The Catalogue
          </h2>

          <div className="h-px bg-[#D9CFC2] flex-1" />
        </div>

        {/* LOADING */}
        {isLoading && (
          <div className="py-24 text-center text-[#81766A]">
            Loading collection...
          </div>
        )}

        {/* EMPTY STATE */}
        {!isLoading && displayProducts.length === 0 && (
          <div className="py-24 text-center text-[#81766A]">
            No products available yet.
          </div>
        )}

        {/* PRODUCTS */}
        {!isLoading && displayProducts.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-5 gap-y-10">
              {visibleProducts.map((product) => (
                <article
                  key={product.id}
                  onClick={() => openProduct(product.id)}
                  className="group cursor-pointer"
                >
                  {/* EXISTING PRODUCT IMAGE */}
                  <div
                    className="relative aspect-[3/4] overflow-hidden rounded-md"
                    style={{ backgroundColor: "#EAE2D8" }}
                  >
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#A99B89]">
                        <span className="material-symbols-outlined text-4xl">
                          image
                        </span>
                      </div>
                    )}
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="pt-3">
                    <h3 className="text-sm font-medium text-[#30271F] group-hover:text-[#987447] transition-colors">
                      {product.title}
                    </h3>

                    <p className="text-xs text-[#81766A] mt-1 line-clamp-2">
                      {product.description}
                    </p>

                    <p className="mt-2 text-sm font-medium text-[#80613F]">
                      {product.currency === "INR" ? "₹" : product.currency}
                      {product.price}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* SHOW MORE */}
            {visibleCount < displayProducts.length && (
              <div className="flex justify-center mt-14">
                <button
                  onClick={() =>
                    setVisibleCount((previous) => previous + 10)
                  }
                  className="border border-[#CFC2B2] rounded-full px-10 py-3.5 text-sm text-[#30271F] hover:bg-[#30271F] hover:text-white transition"
                >
                  Show More
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default Home;
