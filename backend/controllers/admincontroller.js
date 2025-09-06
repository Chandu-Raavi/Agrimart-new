import { db } from "../config/db.js";

// ✅ Admin dashboard
export const getDashboard = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    // Total users & products
    const [users] = await db.query("SELECT COUNT(*) AS totalUsers FROM users");
    const [products] = await db.query("SELECT COUNT(*) AS totalProducts FROM products");

    // Sales Report
    let salesQuery = `
      SELECT 
        p.id AS productId,
        p.name AS productName,
        SUM(c.quantity) AS totalQuantitySold,
        SUM(c.quantity * p.price) AS totalRevenue
      FROM cart c
      JOIN products p ON c.product_id = p.id
    `;

    const params = [];
    if (startDate && endDate) {
      salesQuery += " WHERE c.created_at BETWEEN ? AND ?";
      params.push(startDate, endDate);
    }

    salesQuery += " GROUP BY p.id, p.name ORDER BY totalRevenue DESC";

    const [salesReport] = await db.query(salesQuery, params);

    res.json({
      totalUsers: users[0].totalUsers,
      totalProducts: products[0].totalProducts,
      salesReport,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ error: "Database error" });
  }
};
