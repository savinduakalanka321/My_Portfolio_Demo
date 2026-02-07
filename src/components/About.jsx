import React from "react";
import "./About.css";


const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-image">
                    <img src="/1.png" alt="Savindu Alakanka" />
                </div>
                <div className="about-content">
                    <h2>About Me</h2>
                    <p>
                        Hi! I'm Savindu Alakanka, a passionate Fullstack Software Engineer with expertise in React, Node.js, and modern web technologies. I love building responsive, user-friendly applications and solving real-world problems through clean and efficient code.
                    </p>
                    <p>
                        My experience includes developing full-stack web applications, integrating APIs, and working with databases like MySQL and MongoDB. I enjoy learning new technologies and continuously improving my skills.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
