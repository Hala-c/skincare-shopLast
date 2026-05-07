// routes/productRoutes.js
const express = require("express");
const router = express.Router();
const {
  getAllProducts,
  getFeaturedProducts,
  getCategories,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const {auth} =require('../middleware/auth');
const isAdmin = require("../middleware/role");

// Public routes
router.get("/",getAllProducts);
router.get("/featured",auth ,getFeaturedProducts);
router.get("/categories",getCategories);
router.get("/:id",auth ,getProductById);

// Admin routes (add auth middleware here later)
router.post("/",auth,isAdmin ,createProduct);

router.put("/:id",auth,isAdmin, updateProduct);
router.delete("/:id",auth,isAdmin, deleteProduct);

module.exports = router;
