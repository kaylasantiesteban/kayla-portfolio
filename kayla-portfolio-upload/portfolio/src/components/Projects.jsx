import React from "react";
import { motion as Motion } from "framer-motion";

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import starIcon from "../assets/github-icon.svg";

const projects = [
  {
    id: 1,
    title: "Mental Health Web Application",
    subtitle: "Responsive mental-health awareness experience",
    desc: "HTML, CSS & JavaScript · Kode With Klossy, 2021",
    img: project1,
    link: "https://github.com/kaylasantiesteban/neurOCEAN",
  },
  {
    id: 2,
    title: "Vending Machine Simulation",
    subtitle: "Inventory and transaction simulation built in Java",
    desc: "Java, OOP, UML & JUnit · Course Project, 2024",
    img: project2,
    link: "https://github.com/kaylasantiesteban/vending-machine",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      {/* Header */}
      <div className="projects-header">
        <h2 className="section-title">Featured Projects</h2>
        <p className="projects-description">
          I enjoy turning ideas into practical projects, from responsive web
          experiences to object-oriented Java simulations.
        </p>
      </div>

      {/* Horizontal scroll section */}
      <div className="projects-scroll">
        <div className="projects-row">
          {projects.map((proj) => (
            <Motion.a
              key={proj.id}
              href={proj.link}
              target="_blank"
              rel="noreferrer"
              className="project-card"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              {/* Background */}
              <div className="project-bg">
                <img src={proj.img} alt={`${proj.title} background`} />
              </div>

              {/* GitHub Star Icon */}
              <div className="project-stars">
                <img
                  src={starIcon}
                  alt="Star"
                  style={{
                    width: "19px",
                    height: "19px",
                    marginTop: "5px",
                    opacity: 0.6,
                    objectFit: "contain",
                  }}
                />
                <span>{proj.stars}</span>
              </div>

              {/* Project image */}
              <div className="project-image">
                <img src={proj.img} alt={proj.title} />
              </div>

              {/* Info section */}
              <div className="project-info">
                <h3 className="highlight-white">{proj.title}</h3>
                <p className="project-subtitle text-gradient">{proj.subtitle}</p>
                <p className="project-desc">{proj.desc}</p>
              </div>
            </Motion.a>
          ))}
        </div>
      </div>

      {/* Footer link */}
      <div className="projects-footer">
        <a
          href="https://github.com/kaylasantiesteban"
          target="_blank"
          rel="noreferrer"
          className="hire-link"
        >
          See all projects ↗
        </a>
      </div>
    </section>
  );
};

export default Projects;
