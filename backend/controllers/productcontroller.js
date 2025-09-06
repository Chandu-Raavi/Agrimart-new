import { db } from "../config/db.js"; // your db connection

// ✅ Fetch products for user side
export const getProducts = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM products WHERE is_active = 1 AND stock > 0"
    );
    res.json(rows);
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Add product (Admin only, check if exact name exists)
export const addProduct = async (req, res) => {
  const { name, category, price, stock, image_url, description } = req.body;

  try {
    console.log("📦 Incoming product:", req.body);

    // 🔹 Case-insensitive exact name check
    const [existing] = await db.query(
      "SELECT * FROM products WHERE LOWER(name) = LOWER(?)",
      [name.trim()]
    );

    if (existing.length > 0) {
      return res
        .status(400)
        .json({ message: `Product "${name}" already exists in the database.` });
    }

    // 🔹 Insert new product
    const [result] = await db.query(
      "INSERT INTO products (name, category, price, stock, image_url, description) VALUES (?, ?, ?, ?, ?, ?)",
      [name.trim(), category, price, stock, image_url, description]
    );

    console.log("✅ Insert Result:", result);
    res.json({ message: "Product added successfully", productId: result.insertId });
  } catch (error) {
    console.error("❌ SQL Insert Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Update product
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, category, price, stock, image_url, description, is_active } = req.body;

  try {
    console.log("✏️ Updating product:", id, req.body);

    const [result] = await db.query(
      "UPDATE products SET name=?, category=?, price=?, stock=?, image_url=?, description=?, is_active=? WHERE id=?",
      [name.trim(), category, price, stock, image_url, description, is_active, id]
    );

    console.log("✅ Update Result:", result);
    res.json({ message: "Product updated successfully" });
  } catch (error) {
    console.error("❌ SQL Update Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete product
export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    console.log("🗑️ Deleting product:", id);

    const [result] = await db.query("DELETE FROM products WHERE id=?", [id]);

    console.log("✅ Delete Result:", result);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("❌ SQL Delete Error:", error);
    res.status(500).json({ error: error.message });
  }
};
