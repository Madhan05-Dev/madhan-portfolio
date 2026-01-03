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
          <h3>Backend</h3>
          <ul>
            <li>Python</li>
            <li>Django</li>
            <li>Django REST Framework</li>
            <li>REST API Development</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Database</h3>
          <ul>
            <li>MySQL</li>
            <li>MongoDB <span>(Basic)</span></li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Learning</h3>
          <ul>
            <li>Node.js</li>
            <li>Express.js</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
