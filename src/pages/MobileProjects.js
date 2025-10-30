import { useEffect } from "react";
import "./Projects.css";

const MobileProjects = () => {
  const projects = [
    {
      name: "Flutter E-Commerce App",
      description:
        "Cross-platform mobile shopping app with product catalog, cart management, and payment integration.",
      contributors: [
        { name: "Akash Thakur", linkedin: "https://www.linkedin.com/in/akashthakur/" },
        { name: "Ritika Bansal", linkedin: "https://www.linkedin.com/in/ritikabansal/" },
      ],
      techStack: ["Flutter", "Dart", "Firebase", "Stripe", "Provider"],
    },
    {
      name: "React Native Fitness App",
      description:
        "Comprehensive fitness tracking app with workout plans, progress monitoring, and social features.",
      contributors: [
        { name: "Deepak Rana", linkedin: "https://www.linkedin.com/in/deepakrana/" },
        { name: "Swati Agarwal", linkedin: "https://www.linkedin.com/in/swatiagarwal/" },
      ],
      techStack: ["React Native", "Redux", "Firebase", "AsyncStorage", "Charts"],
    },
    {
      name: "Flutter Chat Application",
      description:
        "Real-time messaging app with group chats, media sharing, push notifications, and end-to-end encryption.",
      contributors: [
        { name: "Gaurav Malik", linkedin: "https://www.linkedin.com/in/gauravmalik/" },
        { name: "Anjali Verma", linkedin: "https://www.linkedin.com/in/anjaliverma/" },
      ],
      techStack: ["Flutter", "Firebase", "Cloud Firestore", "FCM", "Bloc"],
    },
    {
      name: "React Native Food Delivery",
      description:
        "Food ordering and delivery app with restaurant listings, real-time tracking, and payment gateway.",
      contributors: [
        { name: "Nikhil Sharma", linkedin: "https://www.linkedin.com/in/nikhilsharma/" },
        { name: "Tanvi Gupta", linkedin: "https://www.linkedin.com/in/tanvigupta/" },
      ],
      techStack: ["React Native", "Node.js", "MongoDB", "Socket.io", "Maps API"],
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
    <div className="projects-page mobile-theme">
      <div className="background-3d" />
      <h2 className="title">
        Projects Related to <span className="highlight">Mobile Development</span>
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
              <h4>📱 Tech Stack</h4>
              <p>{p.techStack.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileProjects;