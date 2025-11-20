const db = require("../config/database");

exports.getAllProducts = async (req, res) => {
  try {
    const { sortBy } = req.query;

    let query = "SELECT * FROM products";

    // Sort options
    if (sortBy === "price_asc") {
      query += " ORDER BY price ASC";
    } else if (sortBy === "price_desc") {
      query += " ORDER BY price DESC";
    } else if (sortBy === "popularity") {
      query += " ORDER BY stock_quantity DESC"; // Popular = more sold (lower stock)
    } else {
      query += " ORDER BY created_at DESC";
    }

    const [products] = await db.execute(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const [product] = await db.execute(
      "SELECT * FROM products WHERE product_id = ?",
      [req.params.id]
    );

    if (product.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      stock_quantity,
      category,
      image_url,
      sizes,
    } = req.body;

    const [result] = await db.execute(
      "INSERT INTO products (name, description, price, stock_quantity, category, image_url, sizes) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        name,
        description,
        price,
        stock_quantity,
        category,
        image_url,
        sizes || "S,M,L,XL,XXL",
      ]
    );

    res
      .status(201)
      .json({ message: "Product created", product_id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      stock_quantity,
      category,
      image_url,
      sizes,
    } = req.body;

    await db.execute(
      "UPDATE products SET name = ?, description = ?, price = ?, stock_quantity = ?, category = ?, image_url = ?, sizes = ? WHERE product_id = ?",
      [
        name,
        description,
        price,
        stock_quantity,
        category,
        image_url,
        sizes,
        req.params.id,
      ]
    );

    res.json({ message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await db.execute("DELETE FROM products WHERE product_id = ?", [
      req.params.id,
    ]);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
