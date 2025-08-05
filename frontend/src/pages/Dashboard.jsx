import React, { useEffect, useState } from "react";
import API from "../services/api";
import TodoList from "../components/TodoList";
import "./Dashboard.css";
import Navbar from "../components/Navbar";


const Dashboard = () => {
  const [todoLists, setTodoLists] = useState([]);
  const [newListName, setNewListName] = useState("");

  // Fetch all todo lists
  const fetchLists = async () => {
    try {
      const res = await API.get("/todos");
      setTodoLists(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchLists();
  }, []);

  // Create new list
  const handleCreateList = async (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    try {
      await API.post("/todos", { name: newListName });
      setNewListName("");
      fetchLists();
    } catch (err) {
      console.log(err);
    }
  };

  // Delete a list
  const handleDeleteList = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      fetchLists();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />
    <div className="dashboard">
      <h2>Welcome to To-Do Dashboard</h2>
      <form className="create-form" onSubmit={handleCreateList}>
        <input
          type="text"
          placeholder="New List Name"
          value={newListName}
          onChange={(e) => setNewListName(e.target.value)}
        />
        <button type="submit">Create List</button>
      </form>

      <div className="lists">
        {todoLists.map((list) => (
          <TodoList key={list._id} list={list} onDelete={handleDeleteList} refresh={fetchLists} />
        ))}
      </div>
    </div>
    </>
  );
};

export default Dashboard;
