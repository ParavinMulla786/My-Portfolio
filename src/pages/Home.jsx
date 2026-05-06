import React from 'react';

function Home() {
  return (
    <div className="container text-center d-flex flex-column justify-content-center align-items-center" style={{ minHeight: "85vh" }}>

      {/* NAME */}
      <h1 className="fw-bold">
        Hi, I'm <span className="text-primary">Paravin Nasirhusen Mulla</span> 👋
      </h1>

      {/* ROLE */}
      <h4 className="mt-2 text-muted">
        Full Stack Developer | Java Developer | MERN Stack Enthusiast
      </h4>

      {/* INTRO */}
      <p className="lead mt-3 px-3">
        Motivated Computer Science student passionate about Full Stack Development,
        Java, and building scalable real-world applications using modern technologies.
      </p>

      {/* CONTACT INFO */}
      <p className="mt-2">
        📱 +91 9890245341 | 📧 paravinmulla2004@gmail.com
      </p>

      {/* LINKS */}
      <p>
        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
          LinkedIn
        </a>{" "}
        |{" "}
        <a href="https://github.com" target="_blank" rel="noreferrer">
          GitHub
        </a>
      </p>

      {/* BUTTONS */}
      <div className="mt-4">
        <button className="btn btn-primary btn-lg me-3">
          View Projects
        </button>

        <button className="btn btn-outline-dark btn-lg">
          Contact Me
        </button>
      </div>

    </div>
  );
}

export default Home;