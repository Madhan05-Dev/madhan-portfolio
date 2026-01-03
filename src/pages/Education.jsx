import "./education.css";

export default function Education() {
  return (
    <section id="education" className="education">
      <h2 className="section-title">Education</h2>

      {/* M.Sc */}
      <div className="edu-row">
        <div className="edu-left">
          <h3>M.Sc Information Technology</h3>
          <span className="edu-year">09/2023 – 04/2025</span>
        </div>

        <div className="edu-right">
          <p className="college">
            Government Arts College, Coimbatore
          </p>
          <p className="score">
            CGPA : <strong>6.55 / 10.0</strong>
          </p>
        </div>
      </div>

      {/* B.Sc */}
      <div className="edu-row">
        <div className="edu-left">
          <h3>B.Sc Computer Science</h3>
          <span className="edu-year">08/2020 – 05/2023</span>
        </div>

        <div className="edu-right">
          <p className="college">
            Government Arts and Science College, Kangeyam
          </p>
          <p className="score">
            CGPA : <strong>72.59%</strong>
          </p>
        </div>
      </div>

      {/* HSC */}
      <div className="edu-row">
        <div className="edu-left">
          <h3>Higher Secondary Education (HSC)</h3>
          <span className="edu-year">2019 – 2020</span>
        </div>

        <div className="edu-right">
          <p className="college">
            Government Higher Secondary School, Alangiyam
          </p>
          <p className="score">
            Percentage : <strong>60%</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
