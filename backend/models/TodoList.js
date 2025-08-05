const mongoose = require("mongoose");

const TodoItemSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
});

const TodoListSchema = new mongoose.Schema({
  name: { type: String, required: true },
  items: [TodoItemSchema],
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

module.exports = mongoose.model("TodoList", TodoListSchema);
