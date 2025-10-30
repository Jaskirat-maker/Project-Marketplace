import React, { useEffect } from "react";
import "./Projects.css";

const AIProjects = () => {
  const projects = [
    {
      name: "AI Resume Matcher",
      description:
        "An AI tool that matches candidate resumes with job descriptions using NLP and vector embeddings.",
      contributors: [
        { name: "Sophia Davis", linkedin: "https://www.linkedin.com/in/sophiadavis/" },
        { name: "Liam Johnson", linkedin: "https://www.linkedin.com/in/liamjohnson/" },
      ],
      techStack: ["Python", "TensorFlow", "Flask", "NLP"],
    },
    {
      name: "Customer Sentiment Analyzer",
      description:
        "A web app that uses ML models to detect customer sentiment from product reviews.",
      contributors: [
        { name: "Ava Brown", linkedin: "https://www.linkedin.com/in/avabrown/" },
        { name: "Ethan White", linkedin: "https://www.linkedin.com/in/ethanwhite/" },
      ],
      techStack: ["Python", "scikit-learn", "React", "FastAPI"],
    },
    {
      name: "AI Stock Predictor",
      description:
        "Predicts stock market trends using LSTM deep learning models with visualization dashboards.",
      contributors: [
        { name: "Olivia Clark", linkedin: "https://www.linkedin.com/in/oliviaclark/" },
        { name: "Noah Miller", linkedin: "https://www.linkedin.com/in/noahmiller/" },
      ],
      techStack: ["Python", "TensorFlow", "Plotly", "Flask"],
    },
    {
      name: "Smart Health Predictor",
      description:
        "Predicts disease probability based on user health parameters using machine learning.",
      contributors: [
        { name: "Isabella Lewis", linkedin: "https://www.linkedin.com/in/isabellalewis/" },
        { name: "James Walker", linkedin: "https://www.linkedin.com/in/jameswalker/" },
      ],
      techStack: ["Python", "Pandas", "Flask", "ML Algorithms"],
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
    <div className="projects-page ai-theme">
      <div className="background-3d" />
      <h2 className="title">
        Projects Related to <span className="highlight">AI & Machine Learning</span>
      </h2>

      <div className="projects-grid">
        {projects.map((p, index) => (
          <div key={index} className="project-card">
            <h3>{p.name}</h3>
            <p className="description">{p.description}</p>

            <div className="contributors">
              <h4>👥 Contributors</h4>
              <div className="contributors-list">
                {p.contributors.map((c, i) => (
                  <a
                    key={i}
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
              <h4>🧠 Tech Stack</h4>
              <p>{p.techStack.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIProjects;
