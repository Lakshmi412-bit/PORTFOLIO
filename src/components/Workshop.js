import React from "react";
import "./Workshop.css";

const workshops = [
  {
    title: "Salesforce Workshop",
    points: [
      "Participated in an intensive Salesforce workshop focused on application development, data modeling, system integration, and Apex programming.",
      "Gained practical exposure to business process automation, CRM customization, and user-centric application design.",
      "Strengthened skills in building scalable and efficient Salesforce solutions aligned with real-world business requirements."
    ],
  },
  {
    title: "Java Workshop",
    points: [
      "Attended a hands-on Java workshop emphasizing application development and object-oriented programming concepts.",
      "Enhanced proficiency in designing efficient, scalable, and maintainable software solutions using core Java principles.",
      "Applied object-oriented design concepts to solve real-world programming challenges."
    ],
  },
];

const Workshop = () => {
  return (
    <section className="workshop-section" id="workshops">
      <h2 className="section-title">Workshops & Training</h2>

      <div className="workshop-container">
        {workshops.map((workshop, index) => (
          <div className="workshop-card" key={index}>
            <h3>{workshop.title}</h3>
            <ul>
              {workshop.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Workshop;
