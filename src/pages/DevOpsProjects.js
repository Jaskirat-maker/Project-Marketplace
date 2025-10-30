import React from "react";
import "./DevOpsProjects.css";

function DevopsProjects() {
  const projects = [
    {
      title: "CI/CD Pipeline Automation",
      description:
        "Developed a Jenkins-based CI/CD pipeline integrated with GitHub and Docker for automated testing and deployment.",
      contributors: ["Aman Verma", "Jasmine Kaur", "Rohit Sinha"],
      techStack: ["Jenkins", "Docker", "GitHub Actions", "AWS EC2"],
    },
    {
      title: "Kubernetes Cluster Management",
      description:
        "Deployed microservices using Kubernetes and Helm charts for scalable production-ready architecture.",
      contributors: ["Priya Sharma", "Arjun Patel"],
      techStack: ["Kubernetes", "Helm", "Prometheus", "Grafana"],
    },
    {
      title: "Infrastructure as Code (IaC)",
      description:
        "Automated cloud infrastructure using Terraform and Ansible, reducing deployment time by 60%.",
      contributors: ["Nikita Reddy", "Harsh Vardhan"],
      techStack: ["Terraform", "Ansible", "AWS", "Bash"],
    },
    {
      title: "Containerized Monitoring System",
      description:
        "Built a monitoring stack with Prometheus, Loki, and Grafana on Docker Swarm for real-time visualization.",
      contributors: ["Karan Mehta", "Isha Jain"],
      techStack: ["Prometheus", "Loki", "Grafana", "Docker Swarm"],
    },
  ];
  return (
    <div className="devops-container">
      <h1>
        🚀 DevOps <span style={{ color: "#00bfff" }}>Projects</span>
      </h1>
      <p>
        Explore projects focused on automation, containerization, and
        infrastructure scalability.
      </p>
      <div className="project-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-stack">
              {project.techStack.map((tech, i) => (
                <span key={i} className="tech-item">
                  {tech}
                </span>
              ))}
            </div>
            <div className="contributors">
              👩‍💻 <b>Contributors:</b> {project.contributors.join(", ")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default DevopsProjects;
