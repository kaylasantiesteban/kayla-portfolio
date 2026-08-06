import React from "react";
import { motion as Motion } from "framer-motion";

const experiences = [
  {
    organization: "Kode With Klossy",
    dates: "2020–2022",
    title: "Scholar",
    summary:
      "Selected for a competitive coding program advancing women in technology. Completed intensive training in web development, app development, and data science while building projects collaboratively with peers.",
    highlight: "3 years",
    label: "as a scholar",
  },
  {
    organization: "Das Rec Kinder Care",
    dates: "Aug 2023–May 2026",
    title: "Lead",
    summary:
      "Promoted to Lead within six weeks. Supervised daily operations, coordinated activities, communicated with parents, and strengthened my leadership, problem-solving, and organizational skills.",
    highlight: "6 weeks",
    label: "to promotion",
  },
  {
    organization: "National University",
    dates: "Expected Sep 2026",
    title: "B.S. Computer Science",
    summary:
      "Studying data structures and algorithms, object-oriented programming, database systems, and web development while maintaining academic excellence.",
    highlight: "4.0",
    label: "GPA · Dean’s List",
  },
];

const Experience = () => (
  <section id="experience" className="experience-bento-section">
    <div className="section-header">
      <h2 className="section-title">Experience & Education</h2>
    </div>

    <div className="experience-simple-grid">
      {experiences.map((experience, index) => (
        <Motion.article
          key={experience.organization}
          className="bento-card experience-simple-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          viewport={{ once: true }}
        >
          <p className="experience-dates">{experience.dates}</p>
          <h3 className="hero-name">{experience.title}</h3>
          <p className="hero-role">{experience.organization}</p>
          <p className="hero-desc">{experience.summary}</p>
          <div className="experience-highlight">
            <strong>{experience.highlight}</strong>
            <span>{experience.label}</span>
          </div>
        </Motion.article>
      ))}
    </div>
  </section>
);

export default Experience;
