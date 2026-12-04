import express from "express";

import {
  registerUser,
  loginUser,
  getProfile,
  farmerAccess,
  buyerAccess,
} from "../controllers/authController.js";

import {
  protect,
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);

router.post("/login", loginUser);

// Protected route
router.get("/profile", protect, getProfile);

// Farmer-only route
router.get(
  "/farmer",
  protect,
  authorizeRoles("farmer"),
  farmerAccess
);

// Buyer-only route
router.get(
  "/buyer",
  protect,
  authorizeRoles("buyer"),
  buyerAccess
);

export default router;