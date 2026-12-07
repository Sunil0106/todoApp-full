import { nanoid } from "nanoid";
import { readDB, writeDB } from "../utils/database.js";

// Validate YYYY-MM-DD dates
const isValidDate = (date) => {
  if (typeof date !== "string") return false;

  const match = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!match) return false;

  const [, year, month, day] = match;

  const parsed = new Date(Number(year), Number(month) - 1, Number(day));

  return (
    parsed.getFullYear() === Number(year) &&
    parsed.getMonth() === Number(month) - 1 &&
    parsed.getDate() === Number(day)
  );
};

// GET ALL TODOS
export const getTodos = async (req, res) => {
  try {
    const db = await readDB();

    const userData = db.userData.find((item) => item.userId === req.userId);

    if (!userData) {
      return res.status(404).json({
        message: "User data not found",
      });
    }

    return res.json(userData.data);
  } catch (error) {
    console.error("Get todos error:", error);

    return res.status(500).json({
      message: "Failed to fetch todos",
    });
  }
};

// ADD TODO
export const addTodo = async (req, res) => {
  try {
    const { todoName, dueDate } = req.body || {};

    if (typeof todoName !== "string" || !todoName.trim()) {
      return res.status(400).json({
        message: "Todo name is required",
      });
    }

    if (!isValidDate(dueDate)) {
      return res.status(400).json({
        message: "A valid due date is required (YYYY-MM-DD)",
      });
    }

    const db = await readDB();

    const userData = db.userData.find((item) => item.userId === req.userId);

    if (!userData) {
      return res.status(404).json({
        message: "User data not found",
      });
    }

    const newTodo = {
      id: nanoid(),
      todoName: todoName.trim(),
      dueDate,
      isComplete: false,
      createdAt: new Date().toISOString(),
    };

    userData.data.push(newTodo);

    await writeDB(db);

    return res.status(201).json({
      message: "Todo added successfully",
      todo: newTodo,
    });
  } catch (error) {
    console.error("Add todo error:", error);

    return res.status(500).json({
      message: "Failed to add todo",
    });
  }
};

// UPDATE TODO
export const updateTodo = async (req, res) => {
  try {
    const { todoName, dueDate, isComplete } = req.body || {};

    if (
      todoName === undefined &&
      dueDate === undefined &&
      isComplete === undefined
    ) {
      return res.status(400).json({
        message: "At least one field is required",
      });
    }

    if (
      todoName !== undefined &&
      (typeof todoName !== "string" || !todoName.trim())
    ) {
      return res.status(400).json({
        message: "Invalid todo name",
      });
    }

    if (dueDate !== undefined && !isValidDate(dueDate)) {
      return res.status(400).json({
        message: "Invalid due date",
      });
    }

    if (isComplete !== undefined && typeof isComplete !== "boolean") {
      return res.status(400).json({
        message: "isComplete must be a boolean",
      });
    }

    const db = await readDB();

    const userData = db.userData.find((item) => item.userId === req.userId);

    if (!userData) {
      return res.status(404).json({
        message: "User data not found",
      });
    }

    const todo = userData.data.find((item) => item.id === req.params.todoId);

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    if (todoName !== undefined) {
      todo.todoName = todoName.trim();
    }

    if (dueDate !== undefined) {
      todo.dueDate = dueDate;
    }

    if (isComplete !== undefined) {
      todo.isComplete = isComplete;
    }

    await writeDB(db);

    return res.json({
      message: "Todo updated successfully",
      todo,
    });
  } catch (error) {
    console.error("Update todo error:", error);

    return res.status(500).json({
      message: "Failed to update todo",
    });
  }
};

// DELETE TODO
export const deleteTodo = async (req, res) => {
  try {
    const db = await readDB();

    const userData = db.userData.find((item) => item.userId === req.userId);

    if (!userData) {
      return res.status(404).json({
        message: "User data not found",
      });
    }

    const todoIndex = userData.data.findIndex(
      (item) => item.id === req.params.todoId,
    );

    if (todoIndex === -1) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    userData.data.splice(todoIndex, 1);

    await writeDB(db);

    return res.json({
      message: "Todo deleted successfully",
    });
  } catch (error) {
    console.error("Delete todo error:", error);

    return res.status(500).json({
      message: "Failed to delete todo",
    });
  }
};
