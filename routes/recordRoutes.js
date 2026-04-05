const express = require("express");
const router = express.Router();

const {
  createRecord,
  getRecords,
  deleteRecord
} = require("../controllers/recordController");

const { auth, authorize } = require("../middleware/authMiddleware");

//admin can create
router.post("/", auth, authorize("admin"), createRecord);

//admin + analyst can view
router.get("/", auth, authorize("admin", "analyst"), getRecords);

//admin can delete
router.delete("/:id", auth, authorize("admin"), deleteRecord);

module.exports = router;