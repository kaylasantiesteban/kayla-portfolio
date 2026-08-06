import React, { useEffect } from "react";
import {
  motion as Motion,
  useMotionTemplate,
  useMotionValue,
  animate,
} from "framer-motion";
import HeroPhoto from "../assets/profile1.webp";
import mapTexture from "../assets/map.webp";
import StarIcon from "../assets/star.svg";

const COLORS = ["#000000ff"];

const Hero = () => {
  const color = useMotionValue(COLORS[0]);

  const backgroundImage = useMotionTemplate`
    radial-gradient(130% 130% at 130% 0%, #0a0109ff 0%, ${color})
  `;

  useEffect(() => {
    animate(color, COLORS, {
      ease: "easeInOut",
      duration: 12,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, [color]);

  return (
    <Motion.section id="hero" style={{ backgroundImage }} className="hero-aurora">
      {/* MAP BACKDROP */}
      <div className="map-overlay" style={{ backgroundImage: `url(${mapTexture})` }} />

      {/* FLOATING LIGHTS */}
      <div className="hero-light pink" />
      <div className="hero-light orange" />

      <div className="hero-container">
        {/* LEFT SIDE TEXT */}
        <Motion.div
          className="hero-left clean-intro"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src={StarIcon} alt="Sparkle icon" className="sparkle-img" />

          <h1 className="intro-name">
            <span className="highlight-white">Kayla Santi</span>
          </h1>

          <h3 className="intro-role">Computer Science Student · Software Developer</h3>

          <p className="intro-desc">
            Hey there! I am a <span className="white-strong">Computer Science student at National University</span> and a <span className="white-strong">Kode With Klossy Scholar</span> who enjoys building thoughtful, impactful software.
          </p>

          <p className="intro-desc">
            I love participating in <span className="white-strong">hackathons ⭐</span> and collaborating with other developers. I am a <span className="white-strong">Dean’s List student with a 4.0 GPA</span>, currently focused on the projects featured in this portfolio.
          </p>


          <a href="https://www.linkedin.com/in/kayla-santiesteban-506102220/" target="_blank" rel="noreferrer" className="hire-link">
            Connect with me ↗
          </a>
        </Motion.div>

        {/* RIGHT SIDE IMAGE (rectangular version) */}
        <Motion.div
          className="hero-right flat-image"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <img src={HeroPhoto} alt="Kayla Santiesteban" className="hero-image-flat" />
        </Motion.div>
      </div>
    </Motion.section>
  );
};

export default Hero;
