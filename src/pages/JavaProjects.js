import React, { useEffect } from "react";
import "./Projects.css";

const JavaProjects = () => {
  const projects = [
    {
      name: "Spring E-Commerce Platform",
      description:
        "A full-stack e-commerce backend built with Spring Boot, integrating product catalog, orders, and payment modules.",
      contributors: [
        { name: "Emma Watson", linkedin: "https://www.linkedin.com/in/emmawatson/" },
        { name: "Lucas Anderson", linkedin: "https://www.linkedin.com/in/lucasanderson/" },
      ],
      techStack: ["Java", "Spring Boot", "MySQL", "JWT"],
    },
    {
      name: "Employee Management System",
      description:
        "A backend system for managing employees, attendance, and payroll using REST APIs.",
      contributors: [
        { name: "Sophia Lee", linkedin: "https://www.linkedin.com/in/sophialee/" },
        { name: "Daniel Kim", linkedin: "https://www.linkedin.com/in/danielkim/" },
      ],
      techStack: ["Java", "Spring MVC", "Hibernate", "PostgreSQL"],
    },
    {
      name: "Library Management API",
      description:
        "RESTful API for library operations with user authentication, book tracking, and fine management.",
      contributors: [
        { name: "Ella Martinez", linkedin: "https://www.linkedin.com/in/ellamartinez/" },
        { name: "William Brown", linkedin: "https://www.linkedin.com/in/williambrown/" },
      ],
      techStack: ["Java", "Spring Boot", "JPA", "Docker"],
    },
    {
      name: "AI Job Market Backend",
      description:
        "Backend service for job recommendations and AI-based candidate ranking.",
      contributors: [
        { name: "Jasmine Kaur", linkedin: "https://www.linkedin.com/in/jasminekaur/" },
        { name: "Michael Scott", linkedin: "https://www.linkedin.com/in/michaelscott/" },
      ],
      techStack: ["Java", "Spring Boot", "LangChain", "MongoDB"],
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
    <div className="projects-page java-theme">
      <div className="background-3d" />
      <h2 className="title">
        Projects Related to <span className="highlight">Java Backend</span>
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
              <h4>💻 Tech Stack</h4>
              <p>{p.techStack.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JavaProjects;
