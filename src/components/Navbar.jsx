import React, { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import "./navbar.css";
import ResumeModal from "./ResumeModal";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    typeof window !== "undefined" ? localStorage.getItem("theme") || "light" : "light"
  );
  const [showResumeModal, setShowResumeModal] = useState(false);

  const handleClose = () => setOpen(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#home" className="brand" onClick={handleClose}>
          <span className="logo">Madhan</span>
          <span className="brand-sub">Fullstack Developer</span>
        </a>

        <button
          className={`hamburger ${open ? "is-open" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-menu ${open ? "open" : ""}`}>
          <ul className="nav-links">
            <li>
              <a href="#home" onClick={handleClose}>Home</a>
            </li>
            <li>
              <a href="#about" onClick={handleClose}>About</a>
            </li>
            <li>
              <a href="#skills" onClick={handleClose}>Skills</a>
            </li>
            <li>
              <a href="#education" onClick={handleClose}>Education</a>
            </li>
            <li>
              <a href="#projects" onClick={handleClose}>Projects</a>
            </li>
            <li>
              <a href="#contact" onClick={handleClose}>Contact</a>
            </li>
          </ul>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>

            <button className="resume-btn" onClick={() => setShowResumeModal(true)}>
              Resume
            </button>
          </div>
        </nav>
      </div>
      <ResumeModal isOpen={showResumeModal} onClose={() => setShowResumeModal(false)} />
    </header>
  );
}
