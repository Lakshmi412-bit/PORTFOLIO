import React from "react";
import "./Skills.css";

// Import professional icons
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaDatabase
} from "react-icons/fa";

import { SiMongodb, SiTensorflow } from "react-icons/si";

function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 color="#E34F26" /> },
    { name: "CSS", icon: <FaCss3Alt color="#1572B6" /> },
    { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
    { name: "React", icon: <FaReact color="#61DAFB" /> },
    { name: "Node.js", icon: <FaNodeJs color="#339933" /> },
    { name: "Python", icon: <FaPython color="#3776AB" /> },
    { name: "Java", icon: <FaJava color="#007396" /> },
    { name: "SQL", icon: <FaDatabase color="#4DB33D" /> },
    { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
    { name: "Machine Learning", icon: <SiTensorflow color="#FF6F00" /> },
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Skills & Abilities</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-icon">{skill.icon}</div>
            <p className="skill-text">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
