import express from "express";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

// User API
router.get("/", getProducts); // ✅ Fetch products for users

// Admin APIs
router.post("/", addProduct);       // Add product
router.put("/:id", updateProduct);  // Update product
router.delete("/:id", deleteProduct); // Delete product

export default router;
