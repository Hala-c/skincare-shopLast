const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const {auth} =require('../middleware/auth');
const isAdmin = require("../middleware/role");

router.get("/",auth,isAdmin, dashboardController.getDashboard);

module.exports = router;
