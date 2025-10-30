import React, { createContext, useState } from "react";

export const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      title: "Food Delivery App",
      description:
        "Full-stack food ordering platform with restaurant management, real-time tracking, and payment integration.",
      tech: "MERN",
    },
    {
      title: "Social Media Platform",
      description:
        "Instagram-like social platform with photo sharing, stories, messaging, and user interactions.",
      tech: "MERN",
    },
  ]);

  const addProject = (newProject) => {
    setProjects((prev) => [...prev, newProject]);
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject }}>
      {children}
    </ProjectContext.Provider>
  );
};
