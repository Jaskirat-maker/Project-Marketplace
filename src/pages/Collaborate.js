import React from "react";

export default function Collaborate() {
  const collaborators = [
    { name: "Jasmine Kaur", skill: "React + Firebase" },
    { name: "Aman Gupta", skill: "Python + AI" },
    { name: "Simranjeet", skill: "Node.js + ML" },
  ];

  return (
    <div className="page-container">
      <h2>Collaborate on Projects 🤝</h2>
      <ul>
        {collaborators.map((c, i) => (
          <li key={i}>
            <strong>{c.name}</strong> — {c.skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
