import productModel from "../models/product.model.js";

export const createProduct = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    const seller = req.user; // Assuming the authenticated user is the seller
  }catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }

  const images=await Promise.all(req.files.map(async (file)=>{
    return await uploadFile({
        buffer:file.buffer,
        fileName:file.originalname,
    })
  }))
    
}

export const getSellerProducts = async (req, res) => {
  try {
    const seller = req.user; // Assuming the authenticated user is the seller
    const products = await productModel.find({ seller: seller._id });
    res.status(200).json({
        message: "Products fetched successfully",
        products,
        success: true
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}