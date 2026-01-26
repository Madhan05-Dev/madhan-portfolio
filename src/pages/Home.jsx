import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import "./home.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import ResumeModal from "../components/ResumeModal";

export default function Home() {
  const [showResumeModal, setShowResumeModal] = useState(false);

  return (
    <section id="home" className="hero-rich">
      <div className="hero-left">
        <h1>
          Hi There, <br />
          I'm <span>Madhankumar</span>
        </h1>

        <h2 className="typing-text">
          <Typewriter
            words={[
              "Python Full Stack Developer",
              "React Developer",
              "Django Developer",
              "Web Developer",
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1200}
          />
        </h2>

        <p>
          I build modern, responsive and scalable web applications using React &
          Django.
        </p>

        <div className="hero-actions">
          <a href="#about" className="btn-primary">
            About Me
          </a>
          <button className="btn-outline" onClick={() => setShowResumeModal(true)}>
            Download Resume
          </button>
        </div>
      </div>
      <div className="social-icons">
        <a
          href="mailto:iammadhankumar05@gmail.com"
          target="_blank"
          rel="noreferrer"
          title="iammadhankumar05@gmail.com"
        >
          <FaEnvelope />
        </a>

        <a
          href="https://github.com/Madhan05-Dev"
          target="_blank"
          rel="noreferrer"
          title="Madhan05-Dev"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/madhankumar-s-a6244a19a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn-madhankumar-s"
        >
          <FaLinkedin />
        </a>
      </div>

      <div className="hero-right">
        <img src="/avatar.png" alt="Developer Avatar" />
      </div>

      <ResumeModal isOpen={showResumeModal} onClose={() => setShowResumeModal(false)} />
    </section>
  );
}
