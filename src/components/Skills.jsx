import React from "react";
import "./Skills.css";

const skillsData = [
  { skill: "React.js", level: 90 },
  { skill: "Node.js", level: 85 },
  { skill: "JavaScript (ES6+)", level: 95 },
  { skill: "HTML & CSS", level: 95 },
  { skill: "MongoDB & MySQL", level: 80 },
  { skill: "RESTful APIs", level: 85 },
  { skill: "Git & GitHub", level: 90 },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <h2>My Skills</h2>
        <p>Here are some of my technical skills as a Fullstack Software Engineer:</p>

        <div className="skills-list">
          {skillsData.map((item, index) => (
            <div key={index} className="skill">
              <div className="skill-info">
                <span>{item.skill}</span>
                <span>{item.level}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${item.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
