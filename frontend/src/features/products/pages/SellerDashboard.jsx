
import React, { useEffect, useState } from "react";
import { useProduct } from "../hooks/useProduct.js";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const SellerDashboard = () => {
  const { handleGetSellerProducts } = useProduct();

  const sellerProducts = useSelector(
    (state) => state.product.sellerProducts
  );

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteNotice, setDeleteNotice] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await handleGetSellerProducts();
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const displayProducts = sellerProducts || [];

  const handleEdit = (productId) => {
    navigate(`/seller/product/${productId}/edit`);
  };

  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    setDeleteNotice("");
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedProduct(null);
    setDeleteNotice("");
  };

  const handleConfirmDelete = () => {
    // Delete API will be connected after checking your backend.
    setDeleteNotice(
      "Delete API is not connected yet. Your product has not been deleted."
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#29231D] font-sans">

      <main className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16">

        {/* Page Heading */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#987447] mb-3">
              House of Snitch
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl tracking-tight text-[#29231D]">
              Your Collection
            </h1>

            <p className="text-sm text-[#81766A] mt-3">
              Manage and view your listed products.
            </p>
          </div>

          <button
            onClick={() => navigate("/seller/create-product")}
            className="inline-flex items-center justify-center gap-3 bg-[#30271F] text-[#F7F4EE] px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:bg-[#987447] transition-colors duration-300 rounded-md"
          >
            <span className="material-symbols-outlined text-[18px]">
              add
            </span>
            Create Product
          </button>
        </section>

        <div className="h-px w-full bg-[#DED6CA] mb-10" />

        {/* Collection Heading */}
        <div className="flex items-center justify-between mb-7">
          <h2 className="font-serif text-xl text-[#29231D]">
            All Products
          </h2>

          <span className="text-[11px] tracking-wider text-[#81766A]">
            {displayProducts.length} PRODUCTS
          </span>
        </div>

        {/* Loading */}
        {isLoading ? (
          <div className="flex justify-center items-center h-72">
            <div className="w-8 h-8 border-2 border-[#D8CBB9] border-t-[#987447] rounded-full animate-spin" />
          </div>
        ) : displayProducts.length > 0 ? (

          /* Product Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">

            {displayProducts.map((product, index) => {
              const productId = product._id || product.id;

              const imageUrl =
                typeof product.images?.[0] === "string"
                  ? product.images[0]
                  : product.images?.[0]?.url;

              return (
                <article
                  key={productId || index}
                  onClick={() =>
                    navigate(`/seller/product/${productId}`)
                  }
                  className="group cursor-pointer"
                >

                  {/* Product Image */}
                  <div className="relative aspect-[3/4] w-full bg-[#EAE4DA] overflow-hidden rounded-md">

                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={product.title || "Product"}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#A99D8D]">
                        <span className="material-symbols-outlined text-5xl">
                          image
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.04] transition-colors duration-500" />
                  </div>

                  {/* Product Information */}
                  <div className="pt-4">

                    <div className="flex justify-between items-start gap-3">
                      <h3 className="font-serif text-lg text-[#30271F] leading-snug group-hover:text-[#987447] transition-colors">
                        {product.title || "Untitled Product"}
                      </h3>

                      <span className="text-sm font-medium text-[#6F5132] whitespace-nowrap">
                        {product.price?.currency === "INR"
                          ? "₹"
                          : product.price?.currency || "₹"}
                        {product.price?.amount ?? "0"}
                      </span>
                    </div>

                    <p className="text-xs text-[#81766A] mt-2 line-clamp-2 leading-relaxed">
                      {product.description || "No description available."}
                    </p>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#E2DACE]">
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#81766A]">
                        {product.status || "Published"}
                      </span>

                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#987447] flex items-center gap-1.5">
                        View Details
                        <span className="material-symbols-outlined text-[14px]">
                          arrow_forward
                        </span>
                      </span>
                    </div>

                    {/* Edit and Delete Buttons */}
                    <div className="grid grid-cols-2 gap-3 mt-5">

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(productId);
                        }}
                        className="flex items-center justify-center gap-2 bg-[#30271F] text-[#F7F4EE] py-3 rounded-md text-xs font-medium hover:bg-[#987447] transition-all duration-300"
                      >
                        <span className="material-symbols-outlined text-[17px]">
                          edit
                        </span>
                        Edit Product
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openDeleteModal(product);
                        }}
                        className="flex items-center justify-center gap-2 bg-[#F2EAE5] border border-[#DCCBC0] text-[#A0443D] py-3 rounded-md text-xs font-medium hover:bg-[#EADBD3] transition-all duration-300"
                      >
                        <span className="material-symbols-outlined text-[17px]">
                          delete
                        </span>
                        Delete
                      </button>

                    </div>
                  </div>
                </article>
              );
            })}

          </div>

        ) : (

          /* Empty State */
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <div className="w-16 h-16 rounded-full border border-[#DED6CA] flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl text-[#987447]">
                inventory_2
              </span>
            </div>

            <h3 className="font-serif text-2xl text-[#30271F]">
              Your collection awaits
            </h3>

            <p className="text-sm text-[#81766A] mt-3 mb-7">
              You haven't added any products yet.
            </p>

            <button
              onClick={() => navigate("/seller/create-product")}
              className="bg-[#30271F] text-[#F7F4EE] px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] hover:bg-[#987447] transition-colors duration-300 rounded-md"
            >
              Create Your First Product
            </button>
          </div>
        )}

      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-5 backdrop-blur-[3px]"
          onClick={closeDeleteModal}
        >
          <div
            className="w-full max-w-md bg-[#F7F4EE] rounded-lg shadow-2xl p-7 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="w-12 h-12 rounded-full bg-[#F2EAE5] flex items-center justify-center mb-5">
              <span className="material-symbols-outlined text-2xl text-[#A0443D]">
                warning
              </span>
            </div>

            <h2 className="font-serif text-2xl text-[#30271F]">
              Delete Product?
            </h2>

            <p className="text-sm text-[#81766A] leading-relaxed mt-3">
              Are you sure you want to permanently delete{" "}
              <span className="font-semibold text-[#30271F]">
                {selectedProduct.title}
              </span>
              ?
            </p>

            <p className="text-xs text-[#A0443D] mt-3 leading-relaxed">
              This action cannot be undone. You will not be able to recover
              this product or its variants.
            </p>

            {deleteNotice && (
              <p className="text-xs text-[#A0443D] bg-[#F2EAE5] p-3 rounded-md mt-4">
                {deleteNotice}
              </p>
            )}

            <div className="grid grid-cols-2 gap-3 mt-8">

              <button
                type="button"
                onClick={closeDeleteModal}
                className="py-3 rounded-md border border-[#DCCFC0] text-[#30271F] text-xs font-medium hover:bg-[#EDE6DC] transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmDelete}
                className="py-3 rounded-md bg-[#A0443D] text-white text-xs font-medium hover:bg-[#87352F] transition-colors"
              >
                Yes, Delete
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SellerDashboard;
