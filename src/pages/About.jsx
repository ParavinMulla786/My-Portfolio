import React from 'react';
import myimg from '../assets/myimg.jpg';

function About() {
  return (
    <div className="container py-5">

      {/* ================= TOP SECTION ================= */}
      <div className="row align-items-center mb-5">

        {/* LEFT TEXT */}
        <div className="col-md-6">
          <h2 className="fw-bold">About Me</h2>

          <p className="mt-3">
            Hi, I'm a passionate Full Stack Developer who loves building
            modern and responsive web applications.
          </p>

          <p>
            I specialize in MERN Stack (MongoDB, Express, React, Node.js)
            and enjoy solving real-world problems through code.
          </p>

          <p>
            My goal is to become a strong software engineer and contribute
            to impactful projects.
          </p>
        </div>

        {/* IMAGE */}
        <div className="col-md-6 text-center">
          <img
            src={myimg}
            alt="Profile"
            className="img-fluid rounded shadow"
            style={{ maxHeight: "350px" }}
          />
        </div>

      </div>

      {/* ================= EDUCATION ================= */}
      <h3 className="fw-bold text-center mb-4">
        Education 🎓
      </h3>

      <div className="row mb-5">

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow-sm h-100">
            <h5>B.Tech (CSE)</h5>
            <p>Nanasaheb Mahadik College of Engineering</p>
            <small>2022 – 2026</small>
            <div className="fw-bold text-success mt-2">CGPA: 8.5</div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow-sm h-100">
            <h5>HSC (Science)</h5>
            <p>Arts, Commerce and Science College</p>
            <small>2022</small>
            <div className="fw-bold text-primary mt-2">63%</div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card p-3 shadow-sm h-100">
            <h5>SSC</h5>
            <p>Shivaji High School</p>
            <small>2020</small>
            <div className="fw-bold text-success mt-2">91.60%</div>
          </div>
        </div>

      </div>

      {/* ================= TECHNICAL SKILLS ================= */}
      <h3 className="fw-bold text-center mb-4">
        Technical Skills ⚡
      </h3>

      <div className="row">

        <div className="col-md-6 mb-3">
          <div className="card p-3 shadow-sm h-100">
            <h5>Programming Languages</h5>
            <p>Java (Core, OOP, Collections), Python (Basic), C</p>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card p-3 shadow-sm h-100">
            <h5>Backend</h5>
            <p>Spring Boot, REST APIs, Microservices (Basic)</p>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card p-3 shadow-sm h-100">
            <h5>Frontend</h5>
            <p>HTML5, CSS3, JavaScript, React, Bootstrap</p>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card p-3 shadow-sm h-100">
            <h5>Databases</h5>
            <p>MySQL, MongoDB</p>
          </div>
        </div>

        <div className="col-12 mb-3">
          <div className="card p-3 shadow-sm">
            <h5>Tools</h5>
            <p>VS Code, Eclipse, GitHub, Postman, MongoDB, Figma</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default About;