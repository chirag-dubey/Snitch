import productModel from "../model/product.model.js";

export const stockOfVariant = async (productId, variantId) => {
  const product = await productModel.findOne({
    _id: productId,
    "variant._id": variantId,
  });

  const stock = product?.variant?.find((variant) => variant._id.toString() === variantId
  )?.stock;

  return stock || 0;
}