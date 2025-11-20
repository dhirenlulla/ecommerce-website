const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const adminAuth = require("../middleware/adminAuth");

router.get("/orders", adminAuth, adminController.getAllOrders);
router.put("/orders/:id", adminAuth, adminController.updateOrderStatus);
router.get("/inventory", adminAuth, adminController.getInventoryStats);
router.get("/users", adminAuth, adminController.getAllUsers);

module.exports = router;
