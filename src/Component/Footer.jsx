import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-4 mt-5">

      {/* NAME */}
      <h5 className="mb-2">Paravin Nasirhusen Mulla</h5>

      {/* TAGLINE */}
      <p className="mb-2">
        Full Stack Developer | Java | MERN Stack Enthusiast
      </p>

      {/* LINKS */}
      <div className="mb-3">
        <a
          href="https://www.linkedin.com"
          className="text-light me-3"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com"
          className="text-light"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>

      {/* COPYRIGHT */}
      <small className="text-muted">
        © {new Date().getFullYear()} All Rights Reserved
      </small>

    </footer>
  );
}

export default Footer;