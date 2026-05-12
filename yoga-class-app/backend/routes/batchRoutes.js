const express = require("express");
const router = express.Router();

const {
  createBatch,
  getAllBatches,
  assignStudentToBatch,
  deleteBatch,
  updateBatch,
} = require("../controllers/batchController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Create batch
router.post("/", authMiddleware, roleMiddleware("admin"), createBatch);

// Get batches
router.get("/", authMiddleware, getAllBatches);

// Assign student
router.put(
  "/assign",
  authMiddleware,
  roleMiddleware("admin"),
  assignStudentToBatch,
);

router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteBatch);

router.put("/:id", authMiddleware, roleMiddleware("admin"), updateBatch);

module.exports = router;
