import React from "react";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "PhytoGuard -T",
      tech: "CNN • Reset-50 • Multilingual",
      description: "A multilingual tomato leaf disease detection app that identifies diseases in Tomato crops using deep learning.",
    },
    {
      title: "AgriConnect",
      tech: "Java Full Stack • React • Spring Boot • MongoDB",
      description: "An AI-powered system that helps farmers to sell their products directly to consumers, eliminating middlemen.",
    },
    {
      title: "Pandemic Pro Analytics",
      tech: "Python • Data Analysis • Visualization",
      description: "A web app to analyze pandemic data and provide insights.",
    },
    {
      title: "Smart Phone Analysis",
      tech: "R • Data visualization",
      description: " provides insights into smartphone Application trends through comprehensive data analysis and visualization.",
    },
    {
      title: "Portfolio Website",
      tech: "React • CSS • JavaScript",
      description: "A personal portfolio website to showcase projects, skills, and experience with a modern design.",
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-tech">{project.tech}</p>
            <p className="project-desc">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
