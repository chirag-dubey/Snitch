import express from "express";
import {authenticationUser} from "../middleware/auth.middleware.js";
import { validateAddToCart } from "../validator/cart.validator.js";
import { addToCart, getCart } from "../controller/cart.contoller.js";
const router = express.Router();




router.post("/add/:productId/:varientId", authenticationUser,validateAddToCart, addToCart );

/** Get user's cart
 * @route GET /api/cart/get
 * @access Private  
 */
router.get("/", authenticationUser, getCart);

export default router;
