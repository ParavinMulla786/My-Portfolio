import React from 'react';
import myimg from '../assets/myimg.jpg';
import skills from './skills'; // Import skills from separate file

function About() {
  return (
    <div className="container py-5">
      {/* ================= ABOUT SECTION ================= */}
      <div className="row align-items-center gy-4 mb-5">
        {/* LEFT CONTENT */}
        <div className="col-lg-6">
          <h1 className="fw-bold mb-3">About Me</h1>
          
          <p className="text-muted fs-5">
            Hello! I'm <strong>Paravin Nasirhusen Mulla</strong>, a passionate
            Full Stack Developer and Computer Science Engineering student.
          </p>
          
          <p>
            I enjoy building responsive and scalable web applications using
            modern technologies like React, Spring Boot, Node.js, and MongoDB.
          </p>
          
          <p>
            My goal is to continuously improve my development skills and
            contribute to impactful software projects.
          </p>
        </div>
        
        {/* RIGHT IMAGE */}
        <div className="col-lg-6 text-center">
          <img
            src={myimg}
            alt="Paravin Mulla"
            className="img-fluid rounded-4 shadow-lg"
            style={{ maxHeight: '400px', objectFit: 'cover' }}
          />
        </div>
      </div>
      
      {/* ================= EDUCATION SECTION ================= */}
      <div className="mb-5">
        <h2 className="fw-bold text-center mb-4">Education 🎓</h2>
        
        <div className="row gy-4">
          {/* BTECH */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-3">
              <div className="card-body">
                <h5 className="fw-bold">B.Tech - Computer Science</h5>
                <p className="mb-1">Nanasaheb Mahadik College of Engineering, Peth</p>
                <small className="text-muted">2022 – 2026</small>
                <div className="mt-3 text-success fw-bold">CGPA: 8.5</div>
              </div>
            </div>
          </div>
          
          {/* HSC */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-3">
              <div className="card-body">
                <h5 className="fw-bold">HSC - Science</h5>
                <p className="mb-1">Arts, Commerce & Science College</p>
                <small className="text-muted">2022</small>
                <div className="mt-3 text-primary fw-bold">63%</div>
              </div>
            </div>
          </div>
          
          {/* SSC */}
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 p-3">
              <div className="card-body">
                <h5 className="fw-bold">SSC</h5>
                <p className="mb-1">Shivaji High School, Bavachi</p>
                <small className="text-muted">2020</small>
                <div className="mt-3 text-success fw-bold">91.60%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* ================= SKILLS SECTION ================= */}
      <div>
        <h2 className="fw-bold text-center mb-4">Technical Skills ⚡</h2>
        
        <div className="row gy-4">
          {/* Programming Languages */}
          <div className="col-md-6">
            <div className="card border-0 shadow-sm h-100 p-3">
              <div className="card-body">
                <h5 className="fw-bold">Programming Languages</h5>
                <p>{skills.programming.join(", ")}</p>
              </div>
            </div>
          </div>
          
          {/* Backend */}
          <div className="col-md-6">
            <div className="card border-0 shadow-sm h-100 p-3">
              <div className="card-body">
                <h5 className="fw-bold">Backend & Frameworks</h5>
                <p>{skills.backend.join(", ")}</p>
              </div>
            </div>
          </div>
          
          {/* Frontend */}
          <div className="col-md-6">
            <div className="card border-0 shadow-sm h-100 p-3">
              <div className="card-body">
                <h5 className="fw-bold">Frontend Technologies</h5>
                <p>{skills.frontend.join(", ")}</p>
              </div>
            </div>
          </div>
          
          {/* Database */}
          <div className="col-md-6">
            <div className="card border-0 shadow-sm h-100 p-3">
              <div className="card-body">
                <h5 className="fw-bold">Databases</h5>
                <p>{skills.database.join(", ")}</p>
              </div>
            </div>
          </div>
          
          {/* Tools */}
          <div className="col-12">
            <div className="card border-0 shadow-sm p-3">
              <div className="card-body">
                <h5 className="fw-bold">Tools & Platforms</h5>
                <p className="mb-0">{skills.tools.join(", ")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;