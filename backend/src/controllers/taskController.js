import Task from "../models/Task.js";
import asyncHandler from "../utils/asyncHandler.js";
import mongoose from "mongoose";

// CREATE TASK
export const createTask = asyncHandler(async (req, res) => {
  const { title, description, priority, status, dueDate } =
    req.body;

  const task = await Task.create({
    title,
    description,
    priority,
    status,
    dueDate: dueDate || null,
    user: req.user.id
  });

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    task
  });
});

// GET ALL TASKS
export const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search, sortBy } = req.query;

  const filter = {
    user: req.user.id
  };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  if (search) {
    filter.title = {
      $regex: search,
      $options: "i"
    };
  }

  const sortOptions = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    deadline: { dueDate: 1 }
  };

  const sort = sortOptions[sortBy] || sortOptions.newest;

  const tasks = await Task.find(filter).sort(sort);

  res.status(200).json({
    success: true,
    count: tasks.length,
    tasks
  });
});

// GET SINGLE TASK
export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user.id
  });

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    task
  });
});

// UPDATE TASK
export const updateTask = asyncHandler(async (req, res) => {
  const allowedFields = [
    "title",
    "description",
    "status",
    "priority",
    "dueDate"
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: "No valid update fields provided"
    });
  }

  const task = await Task.findOneAndUpdate(
    {
      _id: req.params.id,
      user: req.user.id
    },
    updates,
    {
      new: true,
      runValidators: true
    }
  );

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    task
  });
});

// DELETE TASK
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id
  });

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully"
  });
});

// DASHBOARD STATISTICS
export const getTaskStats = asyncHandler(async (req, res) => {
  const userId = new mongoose.Types.ObjectId(req.user.id);

  const [total, pending, inProgress, completed, overdue] =
    await Promise.all([
      Task.countDocuments({ user: userId }),

      Task.countDocuments({
        user: userId,
        status: "Pending"
      }),

      Task.countDocuments({
        user: userId,
        status: "In Progress"
      }),

      Task.countDocuments({
        user: userId,
        status: "Completed"
      }),

      Task.countDocuments({
        user: userId,
        status: { $ne: "Completed" },
        dueDate: { $lt: new Date(), $ne: null }
      })
    ]);

  res.status(200).json({
    success: true,
    stats: {
      total,
      pending,
      inProgress,
      completed,
      overdue
    }
  });
});