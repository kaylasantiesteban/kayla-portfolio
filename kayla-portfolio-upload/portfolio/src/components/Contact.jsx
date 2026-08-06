import React from "react";
import { motion as Motion } from "framer-motion";
import ProfilePic from "../assets/profile1.webp";
import emailLogo from "../assets/email.png";
import linkedinLogo from "../assets/linkedin.png";
import githubLogo from "../assets/github-icon.svg";

const Contact = () => {
  return (
    <footer id="contact" className="contact-section">
      <Motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <img src={ProfilePic} alt="Kayla Santiesteban" className="contact-avatar" />

        <p className="contact-text">
          Connect with me on LinkedIn or GitHub to follow my latest projects. Feel free to reach out by email about opportunities, hackathons, or collaboration.
        </p>

        <div className="contact-links">
          {/* Email */}
          <a href="mailto:kaylasantiesteban04@gmail.com" className="social-link">
            <img src={emailLogo} alt="Email" className="social-logo" />
            <span className="social-text">Mail</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/kayla-santiesteban-506102220/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <img src={linkedinLogo} alt="LinkedIn" className="social-logo" />
            <span className="social-text">LinkedIn</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/kaylasantiesteban"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <img src={githubLogo} alt="GitHub" className="social-logo" />
            <span className="social-text">GitHub</span>
          </a>
        </div>

        <div className="footer-line" />
        <div className="footer-bottom">
          <p>© 2026 Kayla Santiesteban</p>
          <span className="footer-emoji">☆</span>
        </div>
      </Motion.div>
    </footer>
  );
};

export default Contact;
