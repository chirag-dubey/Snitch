import axios from "axios";
const productApiInstance = axios.create({
  baseURL: "https://api.openai.com/v1",
  credentials: true,
})

export async function createProduct (formData) {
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