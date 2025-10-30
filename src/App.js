// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProjectProvider } from "./context/ProjectContext"; // ✅ Import Project Context

// Components
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import PostProject from "./pages/PostProject";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ExploreProjects from "./pages/ExploreProjects";

// Project Category Pages
import AIProjects from "./pages/AIProjects";
import JavaProjects from "./pages/JavaProjects";
import BlockchainProjects from "./pages/BlockchainProjects";
import MeanProjects from "./pages/MeanProjects";
import MernProjects from "./pages/MernProjects";
import PythonProjects from "./pages/PythonProjects";
import MobileProjects from "./pages/MobileProjects";
import ResearchProjects from "./pages/ResearchProjects";
import DevOpsProjects from "./pages/DevOpsProjects";

function App() {
  return (
    <Router>
      <AuthProvider>
        <ProjectProvider> {/* ✅ Added wrapper here */}
          <Navbar />
          <Routes>
            {/* Public pages */}
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/explore-projects" element={<ExploreProjects />} />
            <Route path="/post-project" element={<PostProject />} />

            {/* Auth pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Optional dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Project Category Pages */}
            <Route path="/ai-projects" element={<AIProjects />} />
            <Route path="/java-projects" element={<JavaProjects />} />
            <Route path="/blockchain-projects" element={<BlockchainProjects />} />
            <Route path="/mean-projects" element={<MeanProjects />} />
            <Route path="/mern-projects" element={<MernProjects />} />
            <Route path="/python-projects" element={<PythonProjects />} />
            <Route path="/mobile-projects" element={<MobileProjects />} />
            <Route path="/research-projects" element={<ResearchProjects />} />
            <Route path="/devops-projects" element={<DevOpsProjects />} />
          </Routes>
        </ProjectProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
