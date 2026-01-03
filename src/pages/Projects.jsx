import "./projects.css";

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">
        Some of the projects I have built using React and Django
      </p>

      <div className="projects-grid">
        {/* Project 1 */}
        <div className="project-card">
          <h3>IT Job Portal</h3>
          <p className="project-desc">
            A React-based IT job portal where users can search and apply for jobs.
            Includes authentication and role-based access.
          </p>
          <p className="tech">
            <strong>Tech:</strong> React, LocalStorage, CSS
          </p>

          <div className="project-links">
            <a href="https://github.com/Madhan05-Dev/it-job-portal.git" target="_blank">GitHub</a>
            <a href="https://it-job-portal-react.netlify.app" target="_blank" className="live">Live Demo</a>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <h3>Mobile Shop E-Commerce Website</h3>
          <p className="project-desc">
            A full-stack mobile shop web application with product browsing, cart, wishlist, orders, and admin dashboard.
Includes authentication, role-based access, and responsive UI.
          </p>
          <p className="tech">
            <strong>Tech:</strong> Django, MySQL, Bootstrap
          </p>

          <div className="project-links">
            <a href="https://github.com/Madhan05-Dev/mobile-shop-webiste.git" target="_blank">GitHub</a>
        
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <h3>CineBook – Online Movie Ticket Booking System</h3>
          <p className="project-desc">
           CineBook is a responsive movie ticket booking web app where users can browse movies, select theatres, show timings, and seats.
After booking, a digital ticket with movie details and a QR code is generated.
          </p>
          <p className="tech">
            <strong>Tech:</strong> HTML, CSS, JavaScript, LocalStorage
          </p>

          <div className="project-links">
            <a href="https://github.com/Madhan05-Dev/cinebook_ticketbooking_website.git" target="_blank">GitHub</a>
            <a href="https://madhan05-dev.github.io/cinebook_ticketbooking_website/" target="_blank" className="live">Live Demo</a>
          </div>
        </div>

        {/* Project 4 */}
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p className="project-desc">
            Personal portfolio website to showcase skills, projects and contact
            details with a clean UI.
          </p>
          <p className="tech">
            <strong>Tech:</strong> React, CSS
          </p>

          <div className="project-links">
            <a href="#" target="_blank">GitHub</a>
            <a href="#" target="_blank" className="live">Live Demo</a>
          </div>
        </div>
      </div>
    </section>
  );
}

