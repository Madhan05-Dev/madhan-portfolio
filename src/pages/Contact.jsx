import { useState } from "react";
import emailjs from "emailjs-com";
import "./contact.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function sendEmail(e) {
    e.preventDefault();

    emailjs
      .send(
        "service_dal3yp2",
        "template_cfsheqa",
        formData,
        "OvPSdSCLwutQjACZf"
      )
      .then(
        () => {
          alert("Message sent successfully 👍");
          setFormData({ name: "", email: "", message: "" });
        },
        () => {
          alert("Failed to send message ❌");
        }
      );
  }

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Contact</h2>
      <p className="section-subtitle">
        Feel free to reach out for opportunities or queries
      </p>

      <form className="contact-form" onSubmit={sendEmail}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Send Message</button>
      </form>

      <div className="contact-info">
        <p>Email: iammadhankumar05@gmail.com</p>
        <p>GitHub: github.com/Madhan05-Dev</p>
        <p>LinkedIn: linkedin.com/in/madhankumar-s</p>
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
    </section>
  );
}
