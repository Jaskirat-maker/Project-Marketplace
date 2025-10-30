import { useEffect } from "react";
import "./Projects.css";

const PythonProjects = () => {
  const projects = [
    {
      name: "Django Blog Platform",
      description:
        "Full-featured blogging platform with user authentication, rich text editor, comments, and SEO optimization.",
      contributors: [
        { name: "Aditya Kumar", linkedin: "https://www.linkedin.com/in/adityakumar/" },
        { name: "Shreya Mishra", linkedin: "https://www.linkedin.com/in/shreyamishra/" },
      ],
      techStack: ["Python", "Django", "PostgreSQL", "Bootstrap", "Celery"],
      status: "Active",
      difficulty: "Intermediate",
    },
    {
      name: "Data Analytics Dashboard",
      description:
        "Interactive dashboard for data visualization and analysis using Plotly and Dash with real-time updates.",
      contributors: [
        { name: "Varun Tiwari", linkedin: "https://www.linkedin.com/in/varuntiwari/" },
        { name: "Meera Nair", linkedin: "https://www.linkedin.com/in/meeranair/" },
      ],
      techStack: ["Python", "Dash", "Plotly", "Pandas", "SQLAlchemy"],
      status: "Recruiting",
      difficulty: "Advanced",
    },
    {
      name: "REST API with FastAPI",
      description:
        "High-performance REST API for microservices with automatic documentation and async support.",
      contributors: [
        { name: "Rajesh Pandey", linkedin: "https://www.linkedin.com/in/rajeshpandey/" },
        { name: "Divya Sinha", linkedin: "https://www.linkedin.com/in/divyasinha/" },
      ],
      techStack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker"],
      status: "Active",
      difficulty: "Intermediate",
    },
    {
      name: "Web Scraping Tool",
      description:
        "Automated web scraping solution with data cleaning, storage, and scheduling capabilities.",
      contributors: [
        { name: "Manish Jha", linkedin: "https://www.linkedin.com/in/manishjha/" },
        { name: "Priyanka Roy", linkedin: "https://www.linkedin.com/in/priyankaroy/" },
      ],
      techStack: ["Python", "Scrapy", "BeautifulSoup", "MongoDB", "Selenium"],
      status: "Completed",
      difficulty: "Beginner",
    },
    {
      name: "Machine Learning Pipeline",
      description:
        "End-to-end ML pipeline with data preprocessing, model training, evaluation, and deployment automation.",
      contributors: [
        { name: "Arjun Malhotra", linkedin: "https://www.linkedin.com/in/arjunmalhotra/" },
        { name: "Kavita Sharma", linkedin: "https://www.linkedin.com/in/kavitasharma/" },
      ],
      techStack: ["Python", "Scikit-learn", "MLflow", "Docker", "Airflow"],
      status: "Active",
      difficulty: "Advanced",
    },
    {
      name: "Cryptocurrency Trading Bot",
      description:
        "Automated trading bot with technical analysis, risk management, and real-time market data integration.",
      contributors: [
        { name: "Rohit Gupta", linkedin: "https://www.linkedin.com/in/rohitgupta/" },
        { name: "Simran Kaur", linkedin: "https://www.linkedin.com/in/simrankaur/" },
      ],
      techStack: ["Python", "Pandas", "NumPy", "Binance API", "TA-Lib"],
      status: "Recruiting",
      difficulty: "Expert",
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
    <div className="projects-page python-theme">
      <div className="background-3d" />
      <h2 className="title">
        Projects Related to <span className="highlight">Python Development</span>
      </h2>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <div className="project-header">
              <h3>{p.name}</h3>
              <div className="project-badges">
                <span className={`status-badge ${p.status.toLowerCase()}`}>{p.status}</span>
                <span className={`difficulty-badge ${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
              </div>
            </div>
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
              <h4>🐍 Tech Stack</h4>
              <p>{p.techStack.join(", ")}</p>
            </div>

            <div className="project-actions">
              <button className="join-btn">Join Project</button>
              <button className="view-btn">View Code</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PythonProjects;