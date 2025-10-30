import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PostProject.css";

export default function PostProject() {
  const [project, setProject] = useState({
    title: "",
    description: "",
    tech: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // 🖊️ Handle input change
  const handleChange = (e) => {
    setProject({ ...project, [e.target.name]: e.target.value });
  };

  // 💾 Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!project.title || !project.description || !project.tech) {
      setMessage("⚠️ Please fill all fields before posting.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    // 🧠 Retrieve existing projects from localStorage
    const storedProjects = JSON.parse(localStorage.getItem("projects")) || [];

    // ➕ Add the new project
    const updatedProjects = [...storedProjects, project];

    // 💾 Save updated list back to localStorage
    localStorage.setItem("projects", JSON.stringify(updatedProjects));

    // ✅ Success message
    setMessage(`✅ Project "${project.title}" posted successfully!`);

    // Clear message after 3 seconds
    setTimeout(() => setMessage(""), 3000);

    // Reset form
    setProject({ title: "", description: "", tech: "" });

    // 🔄 Redirect to Projects page showing this tech stack
    setTimeout(() => {
      navigate(`/projects?query=${project.tech.toLowerCase()}`);
    }, 1000);
  };

  return (
    <div className="page-container">
      <h2>Post a New Project</h2>

      <form onSubmit={handleSubmit} className="post-form">
        <input
          name="title"
          placeholder="Project Title"
          value={project.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Project Description"
          value={project.description}
          onChange={handleChange}
        />

        <input
          name="tech"
          placeholder="Tech Stack (e.g., NodeJS, Java, AI)"
          value={project.tech}
          onChange={handleChange}
        />

        <button type="submit">Post Project</button>
      </form>

      {message && <div className="success-message">{message}</div>}
    </div>
  );
}
