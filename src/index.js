import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { ProjectProvider } from './context/ProjectContext';  // ✅ Import the Provider

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* ✅ Wrap the entire app in ProjectProvider */}
    <ProjectProvider>
      <App />
    </ProjectProvider>
  </React.StrictMode>
);

reportWebVitals();
