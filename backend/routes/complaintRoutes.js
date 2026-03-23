const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createComplaint,
  getAllComplaints,
  getMyComplaints,
  updateStatus
} = require("../controllers/complaintController");

router.post("/", auth, createComplaint);
router.get("/", auth, getAllComplaints);
router.get("/my", auth, getMyComplaints);
router.put("/:id", auth, updateStatus);

module.exports = router;   // ✅ VERY IMPORTANT