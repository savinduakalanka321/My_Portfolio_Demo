import React from "react";
import "./Projects.css";

const projectsData = [
  {
    title: "uTrading App",
    description: "A web-based trading platform with real-time charts and analytics using React and Node.js.",
    liveDemo: "https://utrading-demo.netlify.app",
    github: "https://github.com/savindu-alakanka/uTrading",
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio website built with React and CSS, showcasing projects and skills.",
    liveDemo: "https://savindu-portfolio.netlify.app",
    github: "https://github.com/savindu-alakanka/portfolio",
  },
  {
    title: "Invoice Generator",
    description: "A Java-based invoice generator with dynamic item selection, quantity, and price calculations.",
    liveDemo: "#",
    github: "https://github.com/savindu-alakanka/invoice-generator",
  },
  // Add more projects here
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-links">
                {project.liveDemo && project.liveDemo !== "#" && (
                  <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
