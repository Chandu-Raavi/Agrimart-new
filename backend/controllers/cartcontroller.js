// cartController.js
import { db } from "../config/db.js";

// ---------------- ADD TO CART ----------------
export const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    console.log("🛒 AddToCart Request:", req.body);

    // Insert new or update existing
    await db.query(
      `INSERT INTO cart (user_id, product_id, quantity)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = cart.quantity + VALUES(quantity)`,
      [userId, productId, quantity]
    );

    res.json({ message: "Product added to cart successfully!" });
  } catch (err) {
    console.error("❌ AddToCart Error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ---------------- GET CART ----------------
export const getCart = async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log("📦 Fetching cart for userId:", userId);

    const [rows] = await db.query(
      `SELECT 
         c.id AS cart_id,
         c.quantity,
         p.id AS product_id,
         p.name,
         p.price,
         p.image_url
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [userId]
    );

    console.log("📦 Cart rows:", rows);
    res.json(rows);
  } catch (err) {
    console.error("❌ GetCart Error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ---------------- REMOVE FROM CART ----------------
export const removeFromCart = async (req, res) => {
  try {
    const cartItemId = req.params.cartItemId;
    console.log("🗑 Removing cart item:", cartItemId);

    await db.query(`DELETE FROM cart WHERE id = ?`, [cartItemId]);
    res.json({ message: "Item removed from cart" });
  } catch (err) {
    console.error("❌ RemoveFromCart Error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ---------------- UPDATE QUANTITY ----------------
export const updateCartQuantity = async (req, res) => {
  try {
    const { cartItemId, quantity } = req.body;
    console.log("✏️ Update cart quantity:", cartItemId, quantity);

    if (quantity < 1) return res.status(400).json({ error: "Quantity must be at least 1" });

    await db.query(
      "UPDATE cart SET quantity = ? WHERE id = ?",
      [quantity, cartItemId]
    );

    res.json({ message: "Quantity updated successfully" });
  } catch (err) {
    console.error("❌ UpdateCartQuantity Error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
