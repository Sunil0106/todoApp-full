import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  getTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../controllers/todoController.js";

const router = express.Router();

// Protect all todo routes
router.use(protect);

router.get("/", getTodos);
router.post("/", addTodo);
router.patch("/:todoId", updateTodo);
router.delete("/:todoId", deleteTodo);

export default router;
