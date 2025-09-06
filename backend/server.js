import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import productRoutes from "./routes/productRoutes.js"; // ✅ Import products
import cartRoutes from "./routes/cart.js";
import { db } from "./config/db.js";

// ✅ Load environment variables first
dotenv.config();

// ✅ Debugging check for Gmail credentials
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded" : "Not loaded");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/products", productRoutes);
app.use("/api/cart", cartRoutes);

// ✅ DB Connection test (only for logging)
try {
  const [rows] = await db.query("SELECT 1");
  console.log("✅ Connected to MySQL database");
} catch (err) {
  console.error("❌ Database connection failed:", err.message);
}

// ✅ Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
