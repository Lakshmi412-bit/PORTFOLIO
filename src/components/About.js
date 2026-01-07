import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      <p className="section-text">
        Hi, I’m <strong>Naga Sai Lakshmi Bathini</strong>, a <strong>Data Science student</strong> with a passion for <strong>web development</strong> and <strong>machine learning</strong>.  
        I love building <em>real-world applications</em> that solve practical problems and make a positive impact.  

        With a strong foundation in Python, SQL, R, and Java, I enjoy working on projects that combine <strong>data analysis</strong>, <strong>predictive modeling</strong>, and <strong>full-stack development</strong>.  

        My goal is to leverage my skills in <strong>AI/ML</strong> and <strong>web technologies</strong> to create innovative solutions, learn continuously, and contribute to meaningful projects.  

        When I’m not coding, I enjoy <strong>reading</strong>, <strong>meditation</strong>, and exploring the latest trends in technology.
      </p>

      {/* Academic Voyage Section */}
      <div className="academic-voyage">
        <h3 className="voyage-title">🎓 Academic Voyage</h3>

        <div className="voyage-item">
          <h4 className="degree-title">B.Tech in Computer Science - Data Science</h4>
          <p className="institution-name">MallaReddy University, Hyderabad</p>
          <p className="year-cgpa">2022 - 2026 | CGPA: 9.07</p>
        </div>

        <div className="voyage-item">
          <h4 className="degree-title">Intermediate Education</h4>
          <p className="institution-name">Sri Chaitanya Junior College, Hyderabad</p>
          <p className="year-cgpa">2020 - 2022 | CGPA: 9.49</p>
        </div>

        <div className="voyage-item">
          <h4 className="degree-title">Class X (SSC)</h4>
          <p className="institution-name">Unique High School, Hyderabad</p>
          <p className="year-cgpa">2020 | CGPA: 9.0</p>
        </div>
      </div>

    </section>
  );
}

export default About;
