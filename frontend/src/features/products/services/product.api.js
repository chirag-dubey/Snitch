import axios from "axios";

const productApiInstance = axios.create({
    baseURL: "/api/product",
    withCredentials: true,
});

export async function createProduct(formData) {
    const response = await productApiInstance.post("/create", formData);
    return response.data;
}

export async function getSellerProducts() {
    const response = await productApiInstance.get("/seller");
    return response.data;
}

export async function getAllProducts() {
    const response = await productApiInstance.get("/");
    return response.data;
}

export async function getProductById(id) {
    const response = await productApiInstance.get(`/${id}`);
    return response.data;
}
export const createProductVariant = async (productId, formData) => {
  const response = await productApiInstance.post(
    `/${productId}/variant`,
    formData
  );

  return response.data;
};