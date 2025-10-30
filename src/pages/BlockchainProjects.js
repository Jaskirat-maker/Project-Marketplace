import React, { useEffect } from "react";
import "./Projects.css";

const BlockchainProjects = () => {
  const projects = [
    {
      name: "Decentralized Voting App",
      description:
        "A blockchain-based voting system ensuring transparency, immutability, and anonymity.",
      contributors: [
        { name: "Harper Green", linkedin: "https://www.linkedin.com/in/harpergreen/" },
        { name: "Jack Hill", linkedin: "https://www.linkedin.com/in/jackhill/" },
      ],
      techStack: ["Solidity", "Ethereum", "React", "Web3.js"],
    },
    {
      name: "NFT Marketplace",
      description:
        "A platform for minting, trading, and showcasing NFTs with MetaMask integration.",
      contributors: [
        { name: "Ella Moore", linkedin: "https://www.linkedin.com/in/ellamoore/" },
        { name: "Oliver Harris", linkedin: "https://www.linkedin.com/in/oliverharris/" },
      ],
      techStack: ["Solidity", "Hardhat", "Next.js", "IPFS"],
    },
    {
      name: "Blockchain Supply Chain",
      description:
        "Tracks product origin and authenticity through blockchain smart contracts.",
      contributors: [
        { name: "Mia Patel", linkedin: "https://www.linkedin.com/in/miapatel/" },
        { name: "Noah King", linkedin: "https://www.linkedin.com/in/noahking/" },
      ],
      techStack: ["Solidity", "Hyperledger", "Node.js", "MongoDB"],
    },
    {
      name: "Crypto Donation DApp",
      description:
        "A decentralized donation app that enables transparent crypto transactions.",
      contributors: [
        { name: "Aiden Lewis", linkedin: "https://www.linkedin.com/in/aidenlewis/" },
        { name: "Zoe Carter", linkedin: "https://www.linkedin.com/in/zoecarter/" },
      ],
      techStack: ["React", "Solidity", "Web3.js", "Ethereum"],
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
    <div className="projects-page blockchain-theme">
      <div className="background-3d" />
      <h2 className="title">
        Projects Related to <span className="highlight">Blockchain</span>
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
              <h4>🔗 Tech Stack</h4>
              <p>{p.techStack.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlockchainProjects;
