const db = require("../config/database");

exports.getCart = async (req, res) => {
  try {
    const [cartItems] = await db.execute(
      `SELECT c.cart_id, c.quantity, c.size, p.product_id, p.name, p.price, p.image_url 
             FROM cart c 
             JOIN products p ON c.product_id = p.product_id 
             WHERE c.user_id = ?`,
      [req.user.user_id]
    );

    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    res.json({ cartItems, total });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { product_id, quantity, size } = req.body;

    const [product] = await db.execute(
      "SELECT stock_quantity FROM products WHERE product_id = ?",
      [product_id]
    );

    if (product.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product[0].stock_quantity < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    const [existing] = await db.execute(
      "SELECT * FROM cart WHERE user_id = ? AND product_id = ? AND size = ?",
      [req.user.user_id, product_id, size || "M"]
    );

    if (existing.length > 0) {
      await db.execute(
        "UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ? AND size = ?",
        [quantity, req.user.user_id, product_id, size || "M"]
      );
    } else {
      await db.execute(
        "INSERT INTO cart (user_id, product_id, quantity, size) VALUES (?, ?, ?, ?)",
        [req.user.user_id, product_id, quantity, size || "M"]
      );
    }

    res.status(201).json({ message: "Product added to cart" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;

    await db.execute(
      "UPDATE cart SET quantity = ? WHERE cart_id = ? AND user_id = ?",
      [quantity, req.params.id, req.user.user_id]
    );

    res.json({ message: "Cart updated" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    await db.execute("DELETE FROM cart WHERE cart_id = ? AND user_id = ?", [
      req.params.id,
      req.user.user_id,
    ]);

    res.json({ message: "Item removed from cart" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.clearCart = async (req, res) => {
  try {
    await db.execute("DELETE FROM cart WHERE user_id = ?", [req.user.user_id]);
    res.json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
