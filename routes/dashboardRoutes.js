const express = require("express");
const router = express.Router();

const {
  getSummary,
  getCategoryTotals,
  getMonthlyTrends
} = require("../controllers/dashboardController");

const { auth, authorize } = require("../middleware/authMiddleware");

//viewer can see summary
router.get("/", auth, authorize("admin", "analyst", "viewer"), getSummary);

//only analyst + admin can see analytics
router.get("/categories", auth, authorize("admin", "analyst"), getCategoryTotals);
router.get("/trends", auth, authorize("admin", "analyst"), getMonthlyTrends);

module.exports = router;