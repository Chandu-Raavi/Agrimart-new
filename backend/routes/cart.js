import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity, // ✅ new endpoint
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/add", addToCart);
router.get("/:userId", getCart);
router.delete("/remove/:cartItemId", removeFromCart);
router.put("/update", updateCartQuantity); // ✅ update quantity

export default router;
