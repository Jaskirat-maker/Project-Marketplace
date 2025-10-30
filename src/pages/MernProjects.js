import { useEffect } from "react";
import "./Projects.css";

const MernProjects = () => {
  const projects = [
    {
      name: "Food Delivery App",
      description:
        "Full-stack food ordering platform with restaurant management, real-time tracking, and payment integration.",
      contributors: [
        { name: "Amit Verma", linkedin: "https://www.linkedin.com/in/amitverma/" },
        { name: "Kavya Sharma", linkedin: "https://www.linkedin.com/in/kavyasharma/" },
      ],
      techStack: ["MongoDB", "Express.js", "React", "Node.js", "Stripe API"],
    },
    {
      name: "Social Media Platform",
      description:
        "Instagram-like social platform with photo sharing, stories, messaging, and user interactions.",
      contributors: [
        { name: "Rahul Agarwal", linkedin: "https://www.linkedin.com/in/rahulagarwal/" },
        { name: "Pooja Singh", linkedin: "https://www.linkedin.com/in/poojasingh/" },
      ],
      techStack: ["MongoDB", "Express.js", "React", "Node.js", "Cloudinary"],
    },
    {
      name: "E-Commerce Marketplace",
      description:
        "Multi-vendor marketplace with product catalog, shopping cart, order management, and seller dashboard.",
      contributors: [
        { name: "Siddharth Joshi", linkedin: "https://www.linkedin.com/in/siddharthjoshi/" },
        { name: "Neha Kapoor", linkedin: "https://www.linkedin.com/in/nehakapoor/" },
      ],
      techStack: ["MongoDB", "Express.js", "React", "Node.js", "Redux"],
    },
    {
      name: "Expense Tracker App",
      description:
        "Personal finance management tool with budget tracking, expense categorization, and financial insights.",
      contributors: [
        { name: "Harsh Gupta", linkedin: "https://www.linkedin.com/in/harshgupta/" },
        { name: "Sakshi Yadav", linkedin: "https://www.linkedin.com/in/sakshiyadav/" },
      ],
      techStack: ["MongoDB", "Express.js", "React", "Node.js", "Chart.js"],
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
    <div className="projects-page mern-theme">
      <div className="background-3d" />
      <h2 className="title">
        Projects Related to <span className="highlight">MERN Stack</span>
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
              <h4>⚛️ Tech Stack</h4>
              <p>{p.techStack.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MernProjects;