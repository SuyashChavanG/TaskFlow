import express from "express";
import { body, param, query } from "express-validator";

import protect from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
} from "../controllers/taskController.js";

const router = express.Router();

router.use(protect);

// Dashboard statistics
router.get("/stats", getTaskStats);

// Get tasks with optional filters
router.get(
  "/",
  [
    query("status")
      .optional()
      .isIn(["Pending", "In Progress", "Completed"]),

    query("priority")
      .optional()
      .isIn(["Low", "Medium", "High"]),

    query("sortBy")
      .optional()
      .isIn(["newest", "oldest", "deadline"])
  ],
  validateRequest,
  getTasks
);

// Create task
router.post(
  "/",
  [
    body("title")
      .trim()
      .isLength({ min: 3, max: 100 })
      .withMessage("Title must contain 3–100 characters"),

    body("description")
      .optional()
      .isString()
      .isLength({ max: 1000 }),

    body("priority")
      .optional()
      .isIn(["Low", "Medium", "High"]),

    body("status")
      .optional()
      .isIn(["Pending", "In Progress", "Completed"]),

    body("dueDate")
      .optional({ values: "falsy" })
      .isISO8601()
      .withMessage("Enter a valid due date")
  ],
  validateRequest,
  createTask
);

// Get one task
router.get(
  "/:id",
  [
    param("id").isMongoId().withMessage("Invalid task ID")
  ],
  validateRequest,
  getTaskById
);

// Update task
router.put(
  "/:id",
  [
    param("id").isMongoId().withMessage("Invalid task ID"),

    body("title")
      .optional()
      .trim()
      .isLength({ min: 3, max: 100 }),

    body("description")
      .optional()
      .isString()
      .isLength({ max: 1000 }),

    body("status")
      .optional()
      .isIn(["Pending", "In Progress", "Completed"]),

    body("priority")
      .optional()
      .isIn(["Low", "Medium", "High"]),

    body("dueDate")
      .optional({ values: "falsy" })
      .isISO8601()
      .withMessage("Enter a valid due date")
  ],
  validateRequest,
  updateTask
);

// Delete task
router.delete(
  "/:id",
  [
    param("id").isMongoId().withMessage("Invalid task ID")
  ],
  validateRequest,
  deleteTask
);

export default router;