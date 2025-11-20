const db = require("../config/database");
const sendEmail = require("../utils/sendEmail");

exports.placeOrder = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const { shipping_address, payment_method } = req.body;
    const userId = req.user.user_id;

    const [cartItems] = await connection.execute(
      `SELECT c.*, p.price, p.name, p.stock_quantity FROM cart c 
             JOIN products p ON c.product_id = p.product_id 
             WHERE c.user_id = ?`,
      [userId]
    );

    if (cartItems.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Cart is empty" });
    }

    for (const item of cartItems) {
      if (item.stock_quantity < item.quantity) {
        await connection.rollback();
        return res
          .status(400)
          .json({ message: `Insufficient stock for ${item.name}` });
      }
    }

    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const [orderResult] = await connection.execute(
      "INSERT INTO orders (user_id, total_amount, shipping_address, payment_method) VALUES (?, ?, ?, ?)",
      [userId, totalAmount, shipping_address, payment_method]
    );

    const orderId = orderResult.insertId;

    for (const item of cartItems) {
      await connection.execute(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
        [orderId, item.product_id, item.quantity, item.price]
      );

      await connection.execute(
        "UPDATE products SET stock_quantity = stock_quantity - ? WHERE product_id = ?",
        [item.quantity, item.product_id]
      );
    }

    await connection.execute("DELETE FROM cart WHERE user_id = ?", [userId]);

    await connection.commit();

    const [user] = await connection.execute(
      "SELECT email, name FROM users WHERE user_id = ?",
      [userId]
    );

    try {
      await sendEmail({
        to: user[0].email,
        subject: "Order Confirmation",
        html: `<h2>Thank you, ${
          user[0].name
        }!</h2><p>Order #${orderId} - $${totalAmount.toFixed(2)}</p>`,
      });
    } catch (emailError) {
      console.log("Email failed:", emailError.message);
    }

    res
      .status(201)
      .json({ message: "Order placed successfully", orderId, totalAmount });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: "Order failed", error: error.message });
  } finally {
    connection.release();
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const [orders] = await db.execute(
      "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC",
      [req.user.user_id]
    );
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const [order] = await db.execute(
      "SELECT * FROM orders WHERE order_id = ? AND user_id = ?",
      [req.params.id, req.user.user_id]
    );

    if (order.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    const [items] = await db.execute(
      `SELECT oi.*, p.name, p.image_url FROM order_items oi 
             JOIN products p ON oi.product_id = p.product_id WHERE oi.order_id = ?`,
      [req.params.id]
    );

    res.json({ order: order[0], items });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
