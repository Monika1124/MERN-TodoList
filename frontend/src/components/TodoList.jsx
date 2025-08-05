import React, { useState } from "react";
import API from "../services/api";
import TodoItem from "./TodoItem";
import "./TodoList.css";

const TodoList = ({ list, onDelete, refresh }) => {
  const [newItem, setNewItem] = useState("");

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    try {
      await API.post(`/todos/${list._id}/items`, { text: newItem });
      setNewItem("");
      refresh();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="todo-card">
      <div className="todo-header">
        <h4>{list.name}</h4>
        <button onClick={() => onDelete(list._id)}>Delete</button>
      </div>

      <form onSubmit={handleAddItem}>
        <input
          type="text"
          placeholder="Add new item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="todo-items">
        {list.items.map((item) => (
          <TodoItem key={item._id} item={item} listId={list._id} refresh={refresh} />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
