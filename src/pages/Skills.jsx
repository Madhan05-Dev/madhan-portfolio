import "./skills.css";

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Skills</h2>
      <p className="section-subtitle">
        Technologies I work with and currently learning
      </p>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Frontend</h3>
          <ul>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>JavaScript (ES6)</li>
            <li>React</li>
            <li>Bootstrap</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Backend & APIs</h3>
          <ul>
            <li>Python</li>
            <li>Django</li>
            <li>Django REST Framework</li>
            <li>REST APIs</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Database</h3>
          <ul>
            <li>MySQL</li>
            <li>MongoDB</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Tools</h3>
          <ul>
            <li>Git</li>
            <li>Github</li>
            <li>VS Code</li>
            <li>Netlify</li>
            <li>Postman</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
