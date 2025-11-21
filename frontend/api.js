// API Configuration
const API_URL = "https://ecommerce-backend-6lyz.onrender.com/api";

// Helper function to get token
function getToken() {
  return localStorage.getItem("token");
}

// Helper function to make API calls
async function apiCall(endpoint, method = "GET", data = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  const token = getToken();
  if (token) {
    options.headers["Authorization"] = `Bearer ${token}`;
  }

  if (data && method !== "GET") {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Something went wrong");
    }

    return result;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

// Authentication APIs
async function signup(name, email, password, phone, address) {
  return await apiCall("/auth/signup", "POST", {
    name,
    email,
    password,
    phone,
    address,
  });
}

async function login(email, password) {
  return await apiCall("/auth/login", "POST", { email, password });
}

async function getProfile() {
  return await apiCall("/auth/me");
}

// Product APIs
async function getAllProducts() {
  return await apiCall("/products");
}

async function getProductById(id) {
  return await apiCall(`/products/${id}`);
}

// Cart APIs
async function getCart() {
  return await apiCall("/cart");
}

async function addToCart(productId, quantity = 1, size = "M") {
  return await apiCall("/cart", "POST", {
    product_id: productId,
    quantity,
    size,
  });
}

async function updateCartItem(cartId, quantity) {
  return await apiCall(`/cart/${cartId}`, "PUT", { quantity });
}

async function removeFromCart(cartId) {
  return await apiCall(`/cart/${cartId}`, "DELETE");
}

// Order APIs
async function placeOrder(shippingAddress, paymentMethod) {
  return await apiCall("/orders", "POST", {
    shipping_address: shippingAddress,
    payment_method: paymentMethod,
  });
}

async function getUserOrders() {
  return await apiCall("/orders");
}

async function getOrderById(id) {
  return await apiCall(`/orders/${id}`);
}

// Admin APIs
async function getAllOrders() {
  return await apiCall("/admin/orders");
}

async function updateOrderStatus(orderId, status) {
  return await apiCall(`/admin/orders/${orderId}`, "PUT", { status });
}

async function getInventoryStats() {
  return await apiCall("/admin/inventory");
}

// Check if user is logged in
function isLoggedIn() {
  return !!getToken();
}

// Logout
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
