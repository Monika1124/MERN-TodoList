import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h3 className="logo">ToDo List</h3>
      <div>
        {token && <button onClick={handleLogout} className="logout-btn">Logout</button>}
      </div>
    </nav>
  );
};

export default Navbar;
