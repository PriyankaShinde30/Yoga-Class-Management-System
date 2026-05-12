const express = require("express");
const router = express.Router();

const {
  createStudent,
  getAllStudents,
  updateStudent,
  deactivateStudent,
  activateStudent,
  getMe,
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/me", authMiddleware, getMe);

router.post("/", authMiddleware, roleMiddleware("admin"), createStudent);

router.get("/", authMiddleware, roleMiddleware("admin"), getAllStudents);

router.put("/:id", authMiddleware, roleMiddleware("admin"), updateStudent);

router.put(
  "/:id/activate",
  authMiddleware,
  roleMiddleware("admin"),
  activateStudent,
);

router.put(
  "/:id/deactivate",
  authMiddleware,
  roleMiddleware("admin"),
  deactivateStudent,
);

module.exports = router;
