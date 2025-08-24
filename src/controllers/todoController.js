const Todo = require("../models/todo");

const addTodo = async (req, res) => {
  try {
    const { title, description, userId } = req.body;
    const todo = new Todo({
      title,
      description,
      userId,
    });
    await todo.save();
    return res.status(200).json({
      id: todo._id,
      title: todo.title,
      description: todo.description,
    });
  } catch (e) {
    res.status(500).json({
      message: "Internal server error.",
    });
  }
};
const updateTodo = async (req, res) => {
  try {
    const { title, description, userId } = req.body;
    const { id } = req.params;
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      {
        title,
        description,
        userId,
      },
      { new: true }
    );
    return res.status(200).json({
      id: updatedTodo._id,
      title: updatedTodo.title,
      description: updatedTodo.description,
    });
  } catch (e) {
    res.status(500).json({
      message: "Internal server error.",
    });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    await Todo.findByIdAndDelete(id);
    return res.status(204).end();
  } catch (e) {
    res.status(500).json({
      message: "Internal server error.",
    });
  }
};
const getAllTodos = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = req.query.limit || 2;
    const skip = (page - 1) * limit;

    const totalTodos = await Todo.countDocuments();
    const totalPages = Math.ceil(totalTodos / limit);

    const todos = await Todo.find().skip(skip).limit(limit);
    return res.status(200).json({
      data: todos,
      page: page,
      totalPages: totalPages,
      totalTodos: totalTodos,
      limit: limit,
    });
  } catch (e) {
    res.status(500).json({
      message: "Internal server error.",
    });
  }
};

module.exports = { addTodo, updateTodo, deleteTodo, getAllTodos };
