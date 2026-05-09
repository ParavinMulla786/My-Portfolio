import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const contactInfo = {
    phone: "+91 9890245341",
    email: "paravinmulla2004@gmail.com",
    linkedin: "https://www.linkedin.com/in/paravin-mulla",
    github: "https://github.com/paravinmulla"
  };

  return (
    <div 
      className="container text-center d-flex flex-column justify-content-center align-items-center" 
      style={{ minHeight: "85vh" }}
    >
      {/* WELCOME BADGE */}
      <div className="mb-3">
        <span className="badge bg-primary text-white px-3 py-2 rounded-pill">
          👋 Welcome to my Portfolio
        </span>
      </div>

      {/* NAME */}
      <h1 className="fw-bold display-4">
        I'm <span className="text-primary">Paravin Nasirhusen Mulla</span>
      </h1>

      {/* ROLE */}
      <h5 className="mt-2 text-muted">
        Full Stack Developer | Java Developer | MERN Stack Enthusiast
      </h5>

      {/* INTRO */}
      <p className="lead mt-4 px-3" style={{ maxWidth: "650px" }}>
        Building robust web applications with modern technologies. 
        Currently pursuing Computer Science Engineering and looking for 
        opportunities to create impactful digital solutions.
      </p>

      {/* CONTACT & SOCIAL */}
      <div className="mt-3">
        <p className="mb-2">
          📞 {contactInfo.phone} &nbsp;|&nbsp; ✉️ {contactInfo.email}
        </p>
        <div className="mt-2">
          <a 
            href={contactInfo.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-primary mx-1"
          >
            LinkedIn
          </a>
          <a 
            href={contactInfo.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-sm btn-outline-dark mx-1"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* CTA BUTTONS */}
      <div className="mt-5">
        <button 
          className="btn btn-primary btn-lg me-3 px-4"
          onClick={() => navigate('/projects')}
        >
          Explore Projects →
        </button>

        <button 
          className="btn btn-outline-secondary btn-lg px-4"
          onClick={() => navigate('/contact')}
        >
          Contact Me
        </button>
      </div>
    </div>
  );
}

export default Home;