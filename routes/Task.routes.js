const express = require("express");

const router = express.Router();

const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} = require("../controllers/Task.controllers");
// CREATE TASK


// GET ALL TASKS
router.get("/", getTasks);

// GET SINGLE TASK
router.get("/:id", getTask);

// CREATE TASK
router.post("/", createTask);

// UPDATE TASK
router.put("/:id", updateTask);

// DELETE TASK
router.delete("/:id", deleteTask);

module.exports = router;