
import { useCallback } from "react";
import {
  createProduct,
  getAllProducts,
  getSellerProducts,
  getProductById,
  createProductVariant,
} from "../services/product.api";

import { useDispatch } from "react-redux";
import {
  setProducts,
  setSellerProducts,
} from "../state/product.slice";

export const useProduct = () => {
  const dispatch = useDispatch();

  const handleCreateProduct = useCallback(async (formData) => {
    const data = await createProduct(formData);
    return data.product;
  }, []);

  const handleGetSellerProducts = useCallback(async () => {
    const data = await getSellerProducts();
    dispatch(setSellerProducts(data.products));
  }, [dispatch]);

  const handleGetAllProducts = useCallback(async () => {
    const data = await getAllProducts();
    dispatch(setProducts(data.products));
  }, [dispatch]);

  const handleGetProductById = useCallback(async (id) => {
    const data = await getProductById(id);
    return data.product;
  }, []);

  const handleCreateProductVariant = useCallback(
    async (productId, formData) => {
      const data = await createProductVariant(productId, formData);
      return data.product;
    },
    []
  );

  return {
    handleCreateProduct,
    handleGetSellerProducts,
    handleGetAllProducts,
    handleGetProductById,
    handleCreateProductVariant,
  };
};
