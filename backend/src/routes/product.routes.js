import express from 'express';
import multer from 'multer';
import { authenticationUser,authenticationSeller } from "../middleware/auth.middleware.js";
import { getSellerProducts, getAllProducts, getProductById,createProduct ,createProductVariant} from '../controller/product.controler.js';

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
});

const router = express.Router();

/**
 * GET /api/product/
 * description: Get all products (public)
 */
router.get("/",getAllProducts);



/**
 * GET /api/product/seller
 * description: Get seller's own products (private)
 */
router.get("/seller", authenticationSeller, getSellerProducts);
/**
 * GET /api/product/:id
 * description: Get single product by ID (public)
 */
router.get("/:id", authenticationUser, getProductById);

/**
 * POST /api/product/create
 * description: Create a new product (private)
 */
router.post("/create", authenticationSeller, upload.array("images", 5), createProduct);
/** post variant */

router.post("/:productId/variant", authenticationSeller, upload.array("images", 5), createProductVariant);

export default router;