// routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  getMyOrders
} = require("../controllers/orderController");
const {auth} =require('../middleware/auth');
const isAdmin = require("../middleware/role");

router.post("/checkout",auth, createOrder);
router.get("/", auth,isAdmin,getAllOrders);
router.get("/my-orders", auth, getMyOrders);
router.get("/:id",auth, getOrderById);
router.patch("/:id/status", auth,isAdmin,updateOrderStatus);

module.exports = router;
