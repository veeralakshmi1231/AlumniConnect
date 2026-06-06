const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  updateProfile,
  getProfile,
  getAllUsers,
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/update-profile", updateProfile);
router.get("/profile/:email", getProfile);
router.get("/users", getAllUsers);

module.exports = router;