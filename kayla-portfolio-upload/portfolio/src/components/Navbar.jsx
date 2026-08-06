import React, { useState, useEffect } from "react";
import { motion as Motion } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [time, setTime] = useState("");

  // 🕒 Update time every minute
  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "America/Chicago",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // 🧭 Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
      const sections = document.querySelectorAll("section");
      const scrollPos = window.scrollY + 150;
      sections.forEach((section) => {
        if (
          scrollPos > section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          setActive(section.id);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <Motion.nav
      className={`reflect-navbar ${isScrolled ? "scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* LEFT – Local Time */}
      <div className="nav-time">
        <span>🌙 {time} CT</span>
      </div>

      {/* CENTER – Links */}
      <div className="nav-center">
        {navItems.map((item, index) => (
          <a
            key={index}
            href={`#${item.id}`}
            className={active === item.id ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(item.id);
            }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </Motion.nav>
  );
};

export default Navbar;
