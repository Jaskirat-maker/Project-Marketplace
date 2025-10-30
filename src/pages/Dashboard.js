import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  
  return (
    <div className="dashboard">
      <h2>Welcome, {user?.name || "User"} 👋</h2>
      <p>Your email: {user?.email}</p>
      <button onClick={() => navigate("/profile")}>View Profile</button>
      <button onClick={() => { logout(); navigate("/"); }}>Logout</button>
    </div>
  );
};

export default Dashboard;
