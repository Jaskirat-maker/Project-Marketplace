import { useEffect } from "react";
import "./Projects.css";

const ResearchProjects = () => {
  const projects = [
    {
      name: "Quantum Computing Algorithms",
      description:
        "Research on quantum algorithms for optimization problems and their applications in cryptography and machine learning.",
      contributors: [
        { name: "Dr. Priya Sharma", linkedin: "https://www.linkedin.com/in/drpriyasharma/" },
        { name: "Arjun Mehta", linkedin: "https://www.linkedin.com/in/arjunmehta/" },
      ],
      techStack: ["Qiskit", "Python", "Quantum Circuits", "Linear Algebra"],
      researchArea: "Quantum Computing",
      publications: 2,
    },
    {
      name: "Neural Architecture Search",
      description:
        "Automated design of neural network architectures using evolutionary algorithms and reinforcement learning.",
      contributors: [
        { name: "Dr. Rajesh Kumar", linkedin: "https://www.linkedin.com/in/drrajeshkumar/" },
        { name: "Sneha Patel", linkedin: "https://www.linkedin.com/in/snehapatel/" },
      ],
      techStack: ["PyTorch", "AutoML", "DARTS", "Evolutionary Algorithms"],
      researchArea: "Deep Learning",
      publications: 3,
    },
    {
      name: "Federated Learning Framework",
      description:
        "Privacy-preserving machine learning framework for distributed data without centralized data collection.",
      contributors: [
        { name: "Dr. Anita Singh", linkedin: "https://www.linkedin.com/in/dranitasingh/" },
        { name: "Vikram Gupta", linkedin: "https://www.linkedin.com/in/vikramgupta/" },
      ],
      techStack: ["TensorFlow Federated", "Differential Privacy", "Cryptography"],
      researchArea: "Privacy-Preserving ML",
      publications: 4,
    },
    {
      name: "Biomedical Image Analysis",
      description:
        "AI-powered analysis of medical images for early disease detection using computer vision and deep learning.",
      contributors: [
        { name: "Dr. Meera Joshi", linkedin: "https://www.linkedin.com/in/drmeerajoshi/" },
        { name: "Rohit Verma", linkedin: "https://www.linkedin.com/in/rohitverma/" },
      ],
      techStack: ["OpenCV", "Medical Imaging", "CNN", "DICOM"],
      researchArea: "Medical AI",
      publications: 5,
    },
    {
      name: "Natural Language Processing for Indian Languages",
      description:
        "Developing NLP models and datasets for low-resource Indian languages with focus on sentiment analysis and translation.",
      contributors: [
        { name: "Dr. Kavita Agarwal", linkedin: "https://www.linkedin.com/in/drkavitaagarwal/" },
        { name: "Amit Sharma", linkedin: "https://www.linkedin.com/in/amitsharma/" },
      ],
      techStack: ["Transformers", "BERT", "Multilingual Models", "Linguistics"],
      researchArea: "Computational Linguistics",
      publications: 6,
    },
    {
      name: "Sustainable Computing Systems",
      description:
        "Research on energy-efficient computing architectures and green algorithms for reducing carbon footprint in data centers.",
      contributors: [
        { name: "Dr. Suresh Reddy", linkedin: "https://www.linkedin.com/in/drsureshreddy/" },
        { name: "Pooja Nair", linkedin: "https://www.linkedin.com/in/poojanair/" },
      ],
      techStack: ["Green Computing", "Energy Optimization", "Cloud Computing"],
      researchArea: "Sustainable Technology",
      publications: 3,
    },
    {
      name: "Cybersecurity in IoT Networks",
      description:
        "Investigating security vulnerabilities in IoT devices and developing robust authentication protocols for smart cities.",
      contributors: [
        { name: "Dr. Ravi Malhotra", linkedin: "https://www.linkedin.com/in/drravimalhotra/" },
        { name: "Neha Kapoor", linkedin: "https://www.linkedin.com/in/nehakapoor/" },
      ],
      techStack: ["IoT Security", "Blockchain", "Cryptographic Protocols"],
      researchArea: "Cybersecurity",
      publications: 4,
    },
    {
      name: "Human-Computer Interaction in VR",
      description:
        "Exploring intuitive interaction methods in virtual reality environments for education and healthcare applications.",
      contributors: [
        { name: "Dr. Sanjay Bhatt", linkedin: "https://www.linkedin.com/in/drsanjaybhatt/" },
        { name: "Ritika Jain", linkedin: "https://www.linkedin.com/in/ritikajain/" },
      ],
      techStack: ["Unity", "VR/AR", "Eye Tracking", "Gesture Recognition"],
      researchArea: "Human-Computer Interaction",
      publications: 2,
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
    <div className="projects-page research-theme">
      <div className="background-3d" />
      <h2 className="title">
        Projects Related to <span className="highlight">Research & Innovation</span>
      </h2>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card research-card">
            <h3>{p.name}</h3>
            <p className="description">{p.description}</p>

            <div className="research-area">
              <h4>🔬 Research Area</h4>
              <span className="area-tag">{p.researchArea}</span>
            </div>

            <div className="contributors">
              <h4>👥 Research Team</h4>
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
              <h4>🛠️ Technologies & Methods</h4>
              <p>{p.techStack.join(", ")}</p>
            </div>

            <div className="publications">
              <h4>📚 Publications</h4>
              <span className="pub-count">{p.publications} Published Papers</span>
            </div>

            <div className="research-actions">
              <button className="collaborate-btn">Join Research</button>
              <button className="paper-btn">View Papers</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResearchProjects;