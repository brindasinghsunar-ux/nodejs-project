const express = require("express");
const router = express.Router();
const {
  createClaim,
  getMyClaims,
} = require("../controllers/registration.controller");
const { protect } = require("../middleware/auth"); // Destructured { protect }

router.post("/", protect, createClaim);
router.get("/my-claims", protect, getMyClaims);

module.exports = router;