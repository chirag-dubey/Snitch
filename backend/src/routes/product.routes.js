import express from 'express';
import multer from 'multer';

const upload= multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
})

 const router = express.Router();

 import {authenticateSeller} from '../middlewares/auth.middleware.js';
import { getSellerProducts } from '../controller/product.controler.js';

 router.post("/product", authenticateSeller,uplload.array('images', 5),);

 /**
  * get/api/product/seller
  * description: Get all products
  * access: private
  */
 router.get("/seller",authenticateSeller,getSellerProducts);

 export default router;