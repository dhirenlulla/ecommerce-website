const db = require("../config/database");

exports.getAllOrders = async (req, res) => {
  try {
    const [orders] = await db.execute(
      `SELECT o.*, u.name as customer_name, u.email 
             FROM orders o JOIN users u ON o.user_id = u.user_id 
             ORDER BY o.created_at DESC`
    );
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    await db.execute("UPDATE orders SET status = ? WHERE order_id = ?", [
      status,
      req.params.id,
    ]);
    res.json({ message: "Order status updated" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getInventoryStats = async (req, res) => {
  try {
    const [products] = await db.execute(
      "SELECT * FROM products ORDER BY stock_quantity ASC"
    );
    const [totalOrders] = await db.execute(
      "SELECT COUNT(*) as count FROM orders"
    );
    const [totalRevenue] = await db.execute(
      'SELECT SUM(total_amount) as revenue FROM orders WHERE status != "cancelled"'
    );
    const [lowStock] = await db.execute(
      "SELECT * FROM products WHERE stock_quantity < 10"
    );

    res.json({
      products,
      totalOrders: totalOrders[0].count,
      totalRevenue: totalRevenue[0].revenue || 0,
      lowStock,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await db.execute(
      "SELECT user_id, name, email, phone, created_at FROM users"
    );
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
