import { useEffect } from "react";
import "./Projects.css";

const MeanProjects = () => {
  const projects = [
    {
      name: "Real-Time Chat Application",
      description:
        "A full-stack chat app with real-time messaging, user authentication, and file sharing using Socket.io.",
      contributors: [
        { name: "Arjun Sharma", linkedin: "https://www.linkedin.com/in/arjunsharma/" },
        { name: "Priya Gupta", linkedin: "https://www.linkedin.com/in/priyagupta/" },
      ],
      techStack: ["MongoDB", "Express.js", "Angular", "Node.js", "Socket.io"],
    },
    {
      name: "E-Learning Platform",
      description:
        "Complete learning management system with course creation, video streaming, and progress tracking.",
      contributors: [
        { name: "Rohit Kumar", linkedin: "https://www.linkedin.com/in/rohitkumar/" },
        { name: "Sneha Patel", linkedin: "https://www.linkedin.com/in/snehapatel/" },
      ],
      techStack: ["MongoDB", "Express.js", "Angular", "Node.js", "JWT"],
    },
    {
      name: "Task Management System",
      description:
        "Project management tool with team collaboration, task assignment, and deadline tracking features.",
      contributors: [
        { name: "Vikram Singh", linkedin: "https://www.linkedin.com/in/vikramsingh/" },
        { name: "Ananya Reddy", linkedin: "https://www.linkedin.com/in/ananyareddy/" },
      ],
      techStack: ["MongoDB", "Express.js", "Angular", "Node.js", "Mongoose"],
    },
    {
      name: "Social Media Dashboard",
      description:
        "Analytics dashboard for social media management with post scheduling and engagement metrics.",
      contributors: [
        { name: "Karan Mehta", linkedin: "https://www.linkedin.com/in/karanmehta/" },
        { name: "Riya Jain", linkedin: "https://www.linkedin.com/in/riyajain/" },
      ],
      techStack: ["MongoDB", "Express.js", "Angular", "Node.js", "Chart.js"],
    },
  ];

  useEffect(() => {
    const cards = document.querySelectorAll(".project-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    cards.forEach((card) => observer.observe(card));
  }, []);

  return (
    <div className="projects-page mean-theme">
      <div className="background-3d" />
      <h2 className="title">
        Projects Related to <span className="highlight">MEAN Stack</span>
      </h2>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <h3>{p.name}</h3>
            <p className="description">{p.description}</p>

            <div className="contributors">
              <h4>👥 Contributors</h4>
              <div className="contributors-list">
                {p.contributors.map((c, j) => (
                  <a
                    key={j}
                    href={c.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contributor"
                  >
                    {c.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="tech-stack">
              <h4>🚀 Tech Stack</h4>
              <p>{p.techStack.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MeanProjects;