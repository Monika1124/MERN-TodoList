const TodoList = require("../models/TodoList");

// Get all lists for the logged-in user
exports.getTodoLists = async (req, res) => {
  try {
    const todos = await TodoList.find({ user: req.user });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch to-do lists" });
  }
};

// Create new list
exports.createTodoList = async (req, res) => {
  try {
    const { name } = req.body;
    const newList = new TodoList({ name, user: req.user });
    await newList.save();
    res.status(201).json(newList);
  } catch (err) {
    res.status(500).json({ message: "Failed to create list" });
  }
};

// Update list name
exports.updateTodoList = async (req, res) => {
  try {
    const { name } = req.body;
    const updated = await TodoList.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      { name },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update list" });
  }
};

// Delete list
exports.deleteTodoList = async (req, res) => {
  try {
    await TodoList.findOneAndDelete({ _id: req.params.id, user: req.user });
    res.json({ message: "List deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete list" });
  }
};

// Add item to list
exports.addTodoItem = async (req, res) => {
  try {
    const { text } = req.body;
    const list = await TodoList.findOne({ _id: req.params.id, user: req.user });
    list.items.push({ text });
    await list.save();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Failed to add item" });
  }
};

// Update item
exports.updateTodoItem = async (req, res) => {
  try {
    const { text, completed } = req.body;
    const list = await TodoList.findOne({ _id: req.params.id, user: req.user });
    const item = list.items.id(req.params.itemId);
    if (text !== undefined) item.text = text;
    if (completed !== undefined) item.completed = completed;
    await list.save();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Failed to update item" });
  }
};

// Delete item
exports.deleteTodoItem = async (req, res) => {
  try {
    const list = await TodoList.findOne({ _id: req.params.id, user: req.user });
    list.items = list.items.filter((item) => item._id.toString() !== req.params.itemId);
    await list.save();
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Failed to delete item" });
  }
};
