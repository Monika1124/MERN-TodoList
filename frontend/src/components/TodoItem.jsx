import React, { useState } from "react";
import API from "../services/api";
import "./TodoItem.css";
import { MdModeEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { IoIosSave } from "react-icons/io";

const TodoItem = ({ item, listId, refresh }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(item.text);

  const handleUpdate = async () => {
    try {
      await API.put(`/todos/${listId}/items/${item._id}`, {
        text,
        completed: item.completed,
      });
      setIsEditing(false);
      refresh();
    } catch (err) {
      console.log(err);
    }
  };

  const toggleComplete = async () => {
    try {
      await API.put(`/todos/${listId}/items/${item._id}`, {
        completed: !item.completed,
      });
      refresh();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/todos/${listId}/items/${item._id}`);
      refresh();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />
          <button onClick={handleUpdate}><IoIosSave /></button>
        </>
      ) : (
        <>
          <span
            className={item.completed ? "completed" : ""}
            onClick={toggleComplete}
          >
            {item.text}
          </span>
          <button onClick={() => setIsEditing(true)}><MdModeEdit /></button>
        </>
      )}
      <button onClick={handleDelete}><MdDelete /></button>
    </div>
  );
};

export default TodoItem;
