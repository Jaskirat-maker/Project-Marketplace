import React from "react";
import { useNavigate } from "react-router-dom";
import "./ExploreProjects.css";

const ExploreProjects = () => {
  const navigate = useNavigate();
  
  const domains = [
    { name: "Java Backend", icon: "☕", color: "#f59e0b", path: "/java-projects" },
    { name: "AI / ML", icon: "🤖", color: "#a855f7", path: "/ai-projects" },
    { name: "Blockchain", icon: "🔗", color: "#3b82f6", path: "/blockchain-projects" },
    { name: "MEAN Stack", icon: "🟢", color: "#22c55e", path: "/mean-projects" },
    { name: "MERN Stack", icon: "⚛️", color: "#06b6d4", path: "/mern-projects" },
    { name: "Python", icon: "🐍", color: "#3b82f6", path: "/python-projects" },
    { name: "Mobile Dev", icon: "📱", color: "#ec4899", path: "/mobile-projects" },
    { name: "DevOps", icon: "🚀", color: "#f97316", path: "/devops-projects" },
    { name: "Research", icon: "🔬", color: "#eab308", path: "/research-projects" },
  ];

  const handleDomainClick = (path) => {
    navigate(path);
  };

  return (
    <div className="explore-page">
      <div className="content">
        <h1 className="title">
          <span className="highlight">Find Teammates</span> for Your Next Project
        </h1>
        <p className="subtitle">
          Connect, collaborate, and innovate with passionate developers and creators.
        </p>

        <div className="search-bar">
          <input type="text" placeholder="Search projects, domains, or skills..." />
          <button>Search</button>
        </div>

        <div className="domains">
          {domains.map((domain, index) => (
            <div
              key={index}
              className="domain-card"
              style={{ borderColor: domain.color }}
              onClick={() => handleDomainClick(domain.path)}
            >
              <span className="icon" style={{ color: domain.color }}>
                {domain.icon}
              </span>
              <span className="domain-name">{domain.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreProjects;
