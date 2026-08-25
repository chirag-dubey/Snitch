import { createProduct, getAllProducts, getSellerProducts, getProductById,createProductVariant } from "../services/product.api";
import { useDispatch } from "react-redux";
import { setProducts, setSellerProducts } from "../state/product.slice";

export const useProduct = () => {
    const dispatch = useDispatch();

    async function handleCreateProduct(formData) {
        const data = await createProduct(formData);
        return data.product;
    }

    async function handleGetSellerProducts() {
        const data = await getSellerProducts();
        dispatch(setSellerProducts(data.products));
    }

    async function handleGetAllProducts() {
        const data = await getAllProducts();
        dispatch(setProducts(data.products));
    }

    async function handleGetProductById(id) {
        const data = await getProductById(id);
        return data.product;
    }
    async function handleCreateProductVariant(productId, formData) {
  const data = await createProductVariant(productId, formData);
  return data.product;
   }

    return { handleCreateProduct, handleGetSellerProducts, handleGetAllProducts, handleGetProductById, handleCreateProductVariant };
};