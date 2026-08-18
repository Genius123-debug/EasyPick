const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
  placeOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  updateOrderStatus,
  getAllOrders,
} = require("../controllers/orderController");

// ======================================
// USER ROUTES
// ======================================

// Place Order
router.post("/", authMiddleware, placeOrder);

// Get Logged-in User Orders
router.get("/my-orders", authMiddleware, getMyOrders);

// Get Single Order
router.get("/:id", authMiddleware, getOrderById);

// Cancel Order
router.put("/cancel/:id", authMiddleware, cancelOrder);


// ======================================
// ADMIN ROUTES
// ======================================

// Get All Orders
router.get(
  "/admin/all",
  authMiddleware,
  adminMiddleware,
  getAllOrders
);

// Update Order Status
router.put(
  "/status/:id",
  authMiddleware,
  adminMiddleware,
  updateOrderStatus
);

module.exports = router;