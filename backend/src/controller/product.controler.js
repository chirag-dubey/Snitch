import productModel from "../model/product.model.js";
import { uploadFile } from "../services/storage.service.js";

export const createProduct = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    console.log(req.body);

    const seller = req.user;

    const images = await Promise.all(
      req.files.map(async (file) => {
        return await uploadFile({
          buffer: file.buffer,
          fileName: file.originalname,
        });
      })
    );

    const product = await productModel.create({
      title,
      description,
      price: {
        amount: price,
        currency: "INR"
      },
      seller: seller._id,
      images: images.map(image => ({
         url: image.url
      }))
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error"
    });
  }
};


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

export const getAllProducts = async (req, res) => {
  try {
    const products = await productModel.find().populate('seller', 'name email');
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

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel
      .findById(id)
      .populate("seller", "name email");

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
        success: false,
      });
    }

    // Convert Mongoose Maps into normal JavaScript objects
    const productData = product.toObject({
      flattenMaps: true,
    });

    return res.status(200).json({
      message: "Product fetched successfully",
      product: productData,
      success: true,
    });

  } catch (error) {
    console.error("Get product error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export const createProductVariant = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await productModel.findOne({
      _id: productId,
      seller: req.user._id
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found or you are not the owner",
        success: false
      });
    }

    const images = await Promise.all(
      (req.files || []).map(async (file) => {
        const image = await uploadFile({
          buffer: file.buffer,
          fileName: file.originalname,
        });

        return { url: image.url };
      })
    );

    const price = {
      amount: req.body.priceAmount,
      currency: req.body.currency || "INR"
    };

    const stock = Number(req.body.stock || 0);

    const attributes = JSON.parse(req.body.attributes || "{}");

    product.variant.push({
      images,
      stock,
      attributes,
      price
    });

    await product.save();

    return res.status(201).json({
      success: true,
      message: "Variant created successfully",
      product
    });

  } catch (error) {
    console.error("Create variant error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};