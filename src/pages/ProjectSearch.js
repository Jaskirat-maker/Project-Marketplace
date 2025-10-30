import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Projects.css";

export default function ProjectSearch() {
  const [query, setQuery] = useState("");
  const [filteredProjects, setFilteredProjects] = useState([]);
  const navigate = useNavigate();

  // Comprehensive project database
  const allProjects = [
    // AI/ML Projects
    { name: "AI Resume Analyzer", tech: ["Python", "Machine Learning", "NLP", "TensorFlow"], domain: "AI/ML", path: "/ai-projects" },
    { name: "Deep Learning Stock Predictor", tech: ["TensorFlow", "LSTM", "Python", "Pandas"], domain: "AI/ML", path: "/ai-projects" },
    { name: "Computer Vision Object Detection", tech: ["OpenCV", "YOLO", "Python", "PyTorch"], domain: "AI/ML", path: "/ai-projects" },
    
    // MERN Projects
    { name: "MERN Chat App", tech: ["MongoDB", "Express", "React", "Node.js", "Socket.io"], domain: "MERN Stack", path: "/mern-projects" },
    { name: "E-Commerce Platform", tech: ["MongoDB", "Express", "React", "Node.js", "Stripe"], domain: "MERN Stack", path: "/mern-projects" },
    { name: "Social Media App", tech: ["MongoDB", "Express", "React", "Node.js", "Cloudinary"], domain: "MERN Stack", path: "/mern-projects" },
    
    // Python Projects
    { name: "Django Blog Platform", tech: ["Python", "Django", "PostgreSQL", "Bootstrap"], domain: "Python", path: "/python-projects" },
    { name: "Flask API Server", tech: ["Python", "Flask", "SQLAlchemy", "JWT"], domain: "Python", path: "/python-projects" },
    { name: "Data Analytics Dashboard", tech: ["Python", "Pandas", "Plotly", "Dash"], domain: "Python", path: "/python-projects" },
    
    // Mobile Projects
    { name: "Flutter E-Commerce App", tech: ["Flutter", "Dart", "Firebase", "Provider"], domain: "Mobile", path: "/mobile-projects" },
    { name: "React Native Fitness App", tech: ["React Native", "Redux", "Firebase", "AsyncStorage"], domain: "Mobile", path: "/mobile-projects" },
    { name: "iOS Swift Weather App", tech: ["Swift", "UIKit", "CoreLocation", "WeatherKit"], domain: "Mobile", path: "/mobile-projects" },
    
    // DevOps Projects
    { name: "CI/CD Pipeline", tech: ["Jenkins", "Docker", "Kubernetes", "AWS"], domain: "DevOps", path: "/devops-projects" },
    { name: "Infrastructure as Code", tech: ["Terraform", "AWS", "Ansible", "Prometheus"], domain: "DevOps", path: "/devops-projects" },
    { name: "Monitoring Stack", tech: ["Grafana", "Prometheus", "ELK Stack", "Docker"], domain: "DevOps", path: "/devops-projects" },
    
    // Java Projects
    { name: "Spring Boot Microservices", tech: ["Java", "Spring Boot", "MySQL", "Docker"], domain: "Java", path: "/java-projects" },
    { name: "Enterprise Web App", tech: ["Java", "Spring MVC", "Hibernate", "Thymeleaf"], domain: "Java", path: "/java-projects" },
    
    // Blockchain Projects
    { name: "DeFi Trading Platform", tech: ["Solidity", "Web3.js", "Ethereum", "React"], domain: "Blockchain", path: "/blockchain-projects" },
    { name: "NFT Marketplace", tech: ["Solidity", "IPFS", "MetaMask", "Next.js"], domain: "Blockchain", path: "/blockchain-projects" },
  ];

  useEffect(() => {
    if (query.trim() === "") {
      setFilteredProjects([]);
    } else {
      const filtered = allProjects.filter(project =>
        project.name.toLowerCase().includes(query.toLowerCase()) ||
        project.domain.toLowerCase().includes(query.toLowerCase()) ||
        project.tech.some(tech => 
          tech.toLowerCase().includes(query.toLowerCase())
        )
      );
      setFilteredProjects(filtered);
    }
  }, [query]);

  const handleProjectClick = (project) => {
    navigate(project.path);
  };

  return (
    <div className="projects-page">
      <div className="background-3d" />
      
      <div className="content">
        <h1 className="title">
          <span className="highlight">Search Projects</span> by Technology
        </h1>
        <p className="subtitle">
          Find projects that match your technical skills and interests
        </p>

        <div className="search-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search by technology (e.g., React, Python, AI, Docker)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button>🔍</button>
          </div>
        </div>

        {query && filteredProjects.length > 0 && (
          <div className="search-results">
            <h3>Found {filteredProjects.length} projects matching "{query}"</h3>
            <div className="projects-grid">
              {filteredProjects.map((project, index) => (
                <div 
                  key={index} 
                  className="project-card search-result"
                  onClick={() => handleProjectClick(project)}
                >
                  <h4>{project.name}</h4>
                  <div className="tech-stack">
                    <strong>Technologies:</strong> {project.tech.join(", ")}
                  </div>
                  <div className="domain-tag">
                    <span className="domain">{project.domain}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {query && filteredProjects.length === 0 && (
          <div className="no-results">
            <p>No projects found matching "{query}"</p>
            <p>Try searching for: React, Python, AI, Docker, Flutter, etc.</p>
          </div>
        )}

        {!query && (
          <div className="search-suggestions">
            <h3>Popular Technologies to Search:</h3>
            <div className="tech-tags">
              {["React", "Python", "AI", "Docker", "Flutter", "Node.js", "Java", "Blockchain", "DevOps", "Machine Learning"].map((tech, index) => (
                <button 
                  key={index}
                  className="tech-tag"
                  onClick={() => setQuery(tech)}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
