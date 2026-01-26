import React from "react";
import { FaTimes } from "react-icons/fa";

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const resumes = [
    { name: "Full Stack Developer Resume", file: "/resume-full.pdf" },
    { name: "Frontend Developer Resume", file: "/resume-frontend.pdf" },
  ];

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>
        <h3>Select Resume to Download</h3>
        <div className="resume-list">
          {resumes.map((resume, index) => (
            <a
              key={index}
              href={resume.file}
              download
              className="resume-item"
              onClick={onClose}
            >
              {resume.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;