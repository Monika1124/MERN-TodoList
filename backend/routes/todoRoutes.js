const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getTodoLists,
  createTodoList,
  updateTodoList,
  deleteTodoList,
  addTodoItem,
  updateTodoItem,
  deleteTodoItem,
} = require("../controllers/todoController");

router.use(authMiddleware); // All routes below are protected

// To-Do Lists
router.get("/", getTodoLists);
router.post("/", createTodoList);
router.put("/:id", updateTodoList);
router.delete("/:id", deleteTodoList);

// To-Do Items
router.post("/:id/items", addTodoItem);
router.put("/:id/items/:itemId", updateTodoItem);
router.delete("/:id/items/:itemId", deleteTodoItem);

module.exports = router;
