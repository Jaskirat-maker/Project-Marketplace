import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Projects.css";

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProjects, setFilteredProjects] = useState([]);
  const navigate = useNavigate();

  // All projects from different domains
  const allProjects = [
    // MERN Projects
    {
      name: "Food Delivery App",
      description: "Full-stack food ordering platform with restaurant management, real-time tracking, and payment integration.",
      techStack: ["MongoDB", "Express.js", "React", "Node.js", "Stripe API"],
      domain: "MERN Stack",
      path: "/mern-projects"
    },
    {
      name: "Social Media Platform",
      description: "Instagram-like social platform with photo sharing, stories, messaging, and user interactions.",
      techStack: ["MongoDB", "Express.js", "React", "Node.js", "Cloudinary"],
      domain: "MERN Stack",
      path: "/mern-projects"
    },
    // Python Projects
    {
      name: "Django Blog Platform",
      description: "Full-featured blogging platform with user authentication, rich text editor, comments, and SEO optimization.",
      techStack: ["Python", "Django", "PostgreSQL", "Bootstrap", "Celery"],
      domain: "Python",
      path: "/python-projects"
    },
    {
      name: "Machine Learning Pipeline",
      description: "End-to-end ML pipeline with data preprocessing, model training, evaluation, and deployment automation.",
      techStack: ["Python", "Scikit-learn", "MLflow", "Docker", "Airflow"],
      domain: "Python",
      path: "/python-projects"
    },
    // DevOps Projects
    {
      name: "CI/CD Pipeline Automation",
      description: "Automated deployment pipeline using Jenkins, Docker, and Kubernetes for microservices architecture.",
      techStack: ["Jenkins", "Docker", "Kubernetes", "AWS"],
      domain: "DevOps",
      path: "/devops-projects"
    },
    {
      name: "Infrastructure as Code",
      description: "Terraform-based infrastructure provisioning with automated monitoring and alerting systems.",
      techStack: ["Terraform", "AWS", "Prometheus", "Grafana"],
      domain: "DevOps",
      path: "/devops-projects"
    },
    // Mobile Projects
    {
      name: "Flutter E-Commerce App",
      description: "Cross-platform mobile shopping app with product catalog, cart management, and payment integration.",
      techStack: ["Flutter", "Dart", "Firebase", "Stripe", "Provider"],
      domain: "Mobile Development",
      path: "/mobile-projects"
    },
    {
      name: "React Native Fitness App",
      description: "Comprehensive fitness tracking app with workout plans, progress monitoring, and social features.",
      techStack: ["React Native", "Redux", "Firebase", "AsyncStorage", "Charts"],
      domain: "Mobile Development",
      path: "/mobile-projects"
    },
    // Research Projects
    {
      name: "Quantum Computing Algorithms",
      description: "Research on quantum algorithms for optimization problems and their applications in cryptography and machine learning.",
      techStack: ["Qiskit", "Python", "Quantum Circuits", "Linear Algebra"],
      domain: "Research",
      path: "/research-projects"
    },
    {
      name: "Neural Architecture Search",
      description: "Automated design of neural network architectures using evolutionary algorithms and reinforcement learning.",
      techStack: ["PyTorch", "AutoML", "DARTS", "Evolutionary Algorithms"],
      domain: "Research",
      path: "/research-projects"
    }
  ];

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

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredProjects([]);
    } else {
      const filtered = allProjects.filter(project =>
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.techStack.some(tech => 
          tech.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
      setFilteredProjects(filtered);
    }
  }, [searchQuery]);

  const handleDomainClick = (path) => {
    navigate(path);
  };

  const handleProjectClick = (project) => {
    navigate(project.path);
  };

  return (
    <div className="projects-page">
      <div className="background-3d" />
      
      <div className="content">
        <h1 className="title">
          <span className="highlight">Explore Projects</span> by Technology
        </h1>
        <p className="subtitle">
          Find projects that match your skills and interests
        </p>

        <div className="search-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search by technology, domain, or project name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button>🔍</button>
          </div>
        </div>

        {searchQuery && filteredProjects.length > 0 && (
          <div className="search-results">
            <h3>Search Results ({filteredProjects.length})</h3>
            <div className="projects-grid">
              {filteredProjects.map((project, index) => (
                <div 
                  key={index} 
                  className="project-card search-result"
                  onClick={() => handleProjectClick(project)}
                >
                  <h4>{project.name}</h4>
                  <p className="description">{project.description}</p>
                  <div className="tech-stack">
                    <strong>Tech Stack:</strong> {project.techStack.join(", ")}
                  </div>
                  <div className="domain-tag">
                    <span className="domain">{project.domain}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {searchQuery && filteredProjects.length === 0 && (
          <div className="no-results">
            <p>No projects found matching "{searchQuery}"</p>
            <p>Try searching for: React, Python, DevOps, Mobile, AI, etc.</p>
          </div>
        )}

        {!searchQuery && (
          <div className="domains-section">
            <h2>Browse by Technology Domain</h2>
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
        )}
      </div>
    </div>
  );
};

export default Projects;