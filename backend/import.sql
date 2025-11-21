CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    address TEXT,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    product_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock_quantity INT DEFAULT 0,
    category VARCHAR(50),
    image_url VARCHAR(500),
    sizes VARCHAR(100) DEFAULT 'S,M,L,XL,XXL',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE cart (
    cart_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT DEFAULT 1,
    size VARCHAR(10) DEFAULT 'M',
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    shipping_address TEXT NOT NULL,
    payment_method VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE order_items (
    order_item_id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

INSERT INTO users (name, email, password, is_admin) VALUES 
('Admin User', 'admin@ecom.com', '$2a$10$rYvLYjH8eF.H6JKYVqXxS.xqkJPXZXXm1Jk1Qy2Hs3mKqLq4Gqzim', TRUE);

INSERT INTO products (name, description, price, stock_quantity, category, image_url, sizes) VALUES 
('Funky Half-Sleeve Shirt', 'Stylish funky shirt', 3499.00, 50, 'Shirts', 'img.png/products/f1.jpg', 'S,M,L,XL,XXL'),
('Floral Print Shirt', 'Beautiful floral print', 3799.00, 45, 'Shirts', 'img.png/products/f2.jpg', 'S,M,L,XL,XXL'),
('Cotton Shirt', 'Rich cotton fabric', 2999.00, 60, 'Shirts', 'img.png/products/f3.jpg', 'S,M,L,XL,XXL'),
('Denim Shirt', 'Classic denim', 4199.00, 40, 'Shirts', 'img.png/products/f6.jpg', 'S,M,L,XL,XXL'),
('Baggy Pants', 'Comfortable baggy pants', 4599.00, 35, 'Pants', 'img.png/products/f7.jpg', 'S,M,L,XL,XXL'),
('Colorful Abstract Print Shirt', 'Vibrant multicolor abstract', 3299.00, 30, 'Shirts', 'img.png/products/shirt1.jpg', 'S,M,L,XL,XXL'),
('Tropical Lily Print Shirt', 'Elegant lily print', 3599.00, 25, 'Shirts', 'img.png/products/shirt2.jpg', 'S,M,L,XL,XXL'),
('Vintage Floral Print Shirt', 'Vintage floral pattern', 3999.00, 28, 'Shirts', 'img.png/products/shirt3.jpg', 'S,M,L,XL,XXL'),
('Cherry Blossom White Shirt', 'Pink cherry blossom', 3399.00, 32, 'Shirts', 'img.png/products/shirt4.jpg', 'S,M,L,XL,XXL'),
('Navy Floral Garden Shirt', 'Navy with pink florals', 3699.00, 20, 'Shirts', 'img.png/products/shirt5.jpg', 'S,M,L,XL,XXL'),
('Color Block Corduroy Shirt', 'Orange and blue block', 4299.00, 18, 'Shirts', 'img.png/products/shirt6.jpg', 'S,M,L,XL,XXL'),
('Light Blue Linen Shirt', 'Light blue linen', 2799.00, 35, 'Shirts', 'img.png/products/shirt7.jpg', 'S,M,L,XL,XXL'),
('Gingham Check Shirt', 'Blue gingham', 2499.00, 40, 'Shirts', 'img.png/products/shirt8.jpg', 'S,M,L,XL,XXL'),
('Classic White Linen Shirt', 'White linen', 2699.00, 45, 'Shirts', 'img.png/products/shirt9.jpg', 'S,M,L,XL,XXL'),
('Vintage Map Print Shirt', 'Map typography', 3199.00, 22, 'Shirts', 'img.png/products/shirt10.jpg', 'S,M,L,XL,XXL'),
('Denim Long Sleeve Shirt', 'Denim long sleeve', 3999.00, 30, 'Shirts', 'img.png/products/shirt11.jpg', 'S,M,L,XL,XXL'),
('Khaki Safari Shirt', 'Khaki safari style', 3499.00, 25, 'Shirts', 'img.png/products/shirt12.jpg', 'S,M,L,XL,XXL'),
('Charcoal Linen Short Sleeve', 'Charcoal grey', 3099.00, 28, 'Shirts', 'img.png/products/shirt13.jpg', 'S,M,L,XL,XXL'),
('AMIRI Shirt', 'Premium AMIRI tee', 7499.00, 15, 'Shirts', 'img.png/products/amiri.jpg', 'S,M,L,XL,XXL'),
('Floral Embroidered Linen Pants', 'Beige floral pants', 4899.00, 20, 'Pants', 'img.png/products/pants1.jpg', 'S,M,L,XL,XXL'),
('Striped Summer Shorts', 'Striped shorts', 2199.00, 35, 'Shorts', 'img.png/products/shorts1.jpg', 'S,M,L,XL'),
('Cat Print Oversized Blouse', 'Cat print blouse', 2999.00, 24, 'Tops', 'img.png/products/top1.jpg', 'S,M,L,XL');