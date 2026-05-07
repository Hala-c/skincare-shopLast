const express = require("express");
const router = express.Router();

const {
  createCategory,
  getCategories,
  deleteCategory,
  updateCategory,
} = require("../controllers/categoryController");
const {auth}=require("../middleware/auth");
const isAdmin = require("../middleware/role");

router.post("/",auth,isAdmin,createCategory);
router.get("/",getCategories);
router.delete("/:id",auth,isAdmin, deleteCategory);
router.put("/:id",auth,isAdmin, updateCategory);

module.exports = router;
