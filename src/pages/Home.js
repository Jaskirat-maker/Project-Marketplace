import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/projects?query=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "100px 20px",
        background: "linear-gradient(to bottom, #0b001a, #000)",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1>
        <span style={{ color: "#00bfff" }}>Find Teammates</span> for Your Next Project
      </h1>
      <p>Connect, collaborate, and innovate with passionate developers and creators.</p>

      <div style={{ marginTop: "30px" }}>
        <input
          type="text"
          placeholder="Search projects, domains, or skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "12px 16px",
            borderRadius: "8px 0 0 8px",
            border: "none",
            width: "350px",
            outline: "none",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "12px 20px",
            borderRadius: "0 8px 8px 0",
            border: "none",
            background: "linear-gradient(to right, #00bfff, #7b2ff7)",
            color: "white",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default Home;
