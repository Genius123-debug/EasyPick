const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// ======================================
// PUBLIC ROUTES
// ======================================

// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getProductById);


// ======================================
// ADMIN ROUTES
// ======================================

// Add product
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  addProduct
);

// Update product
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateProduct
);

// Delete product
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteProduct
);

module.exports = router;