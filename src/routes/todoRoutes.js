const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authenticationMiddleware");
const authorizeMiddleware = require("../middleware/authorizationMiddleware");
const {
  addTodo,
  updateTodo,
  deleteTodo,
  getAllTodos,
} = require("../controllers/todoController");

router.post("/todos", authMiddleware, addTodo);
router.put("/todos/:id", authMiddleware, authorizeMiddleware, updateTodo);
router.delete("/todos/:id", authMiddleware, authorizeMiddleware, deleteTodo);
router.get("/todos", authMiddleware, getAllTodos);

module.exports = router;
