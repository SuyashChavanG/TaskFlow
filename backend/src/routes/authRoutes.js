import express from "express";
import { body } from "express-validator";

import {
  registerUser,
  loginUser,
  getCurrentUser
} from "../controllers/authController.js";

import validateRequest from "../middleware/validateRequest.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/register",
  [
    body("name")
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage("Name must contain 2–50 characters"),

    body("email")
      .isEmail()
      .withMessage("Enter a valid email"),

    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters")
  ],
  validateRequest,
  registerUser
);

router.post(
  "/login",
  [
    body("email")
      .isEmail()
      .withMessage("Enter a valid email"),

    body("password")
      .notEmpty()
      .withMessage("Password is required")
  ],
  validateRequest,
  loginUser
);

router.get("/me", protect, getCurrentUser);

export default router;