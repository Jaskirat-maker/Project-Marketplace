// src/pages/SearchResults.js
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function SearchResults() {
  const [projects, setProjects] = useState([]);
  const [collaborators, setCollaborators] = useState([]);

  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q"); // ?q=nodejs

  useEffect(() => {
    if (query) {
      // 🔹 Call your backend API
      fetch(`http://localhost:5000/api/search?q=${query}`)
        .then((res) => res.json())
        .then((data) => {
          setProjects(data.projects);
          setCollaborators(data.collaborators);
        })
        .catch((err) => console.error("Search error:", err));
    }
  }, [query]);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Search Results for "{query}"</h2>

      <h3>Projects</h3>
      {projects.length ? (
        <ul>
          {projects.map((p) => (
            <li key={p.id}>{p.title} — {p.domain}</li>
          ))}
        </ul>
      ) : (
        <p>No related projects found.</p>
      )}

      <h3>Collaborators</h3>
      {collaborators.length ? (
        <ul>
          {collaborators.map((c) => (
            <li key={c.id}>{c.name} — {c.skills.join(", ")}</li>
          ))}
        </ul>
      ) : (
        <p>No collaborators found.</p>
      )}
    </div>
  );
}
