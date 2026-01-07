import React, { useState } from "react";
import "./Certificates.css";

import pearson from "../assets/certificates/Pearson.png";
import nlpCert from "../assets/certificates/Intro to NLP.png";
import awsCloud from "../assets/certificates/AWS-Cloud.png";
import pythonDataCert from "../assets/certificates/Intro to python programming.png";
import saylorCert from "../assets/certificates/Professional Writing.png";
import basicsCert from "../assets/certificates/Python Basics.png";

const certificates = [
  { image: pearson, title: "Global English Standard", issuer: "Pearson" },
  { image: nlpCert, title: "Intro to NLP", issuer: "Infosys Springboard" },
  { image: awsCloud, title: "AWS Cloud Foundations", issuer: "AWS Academy" },
  { image: pythonDataCert, title: "Intro to Python", issuer: "Coursera" },
  { image: saylorCert, title: "Professional Writing", issuer: "Saylor Academy" },
  { image: basicsCert, title: "Python Basics", issuer: "Coursera" },
];

function Certificates() {
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((active - 1 + certificates.length) % certificates.length);
  const next = () =>
    setActive((active + 1) % certificates.length);

  return (
    <section id="certificates" className="certificates-section">
      <h2 className="section-title">Certificates</h2>

      <div className="coverflow-container">
        <button className="nav-btn left" onClick={prev}>‹</button>

        <div className="coverflow">
          {certificates.map((cert, index) => {
            let position = index - active;

            if (position < -2) position += certificates.length;
            if (position > 2) position -= certificates.length;

            return (
              <div
                key={index}
                className={`coverflow-card position-${position}`}
              >
                <img src={cert.image} alt={cert.title} />
                <div className="card-info">
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button className="nav-btn right" onClick={next}>›</button>
      </div>
    </section>
  );
}

export default Certificates;
