import React from 'react';
import { Link } from 'react-router-dom';
import projects from '../data';

function Projects() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5 mb-2">My Projects 🚀</h1>
        <p className="text-muted">Building solutions, one project at a time</p>
        <hr className="w-25 mx-auto" />
      </div>

      <div className="row g-4">
        {projects.map((project) => (
          <div key={project.id} className="col-md-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h3 className="fw-bold mb-0">{project.title}</h3>
                  <span className="badge bg-primary rounded-pill">
                    {project.category || "Project"}
                  </span>
                </div>
                
                <p className="text-secondary mb-3">{project.description}</p>
                
                <div className="mb-3">
                  <div className="d-flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="badge bg-light text-dark">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="d-flex gap-2 mt-auto">
                  <Link
                    to={`/projects/${project.id}`}
                    className="btn btn-outline-primary"
                  >
                    Learn More →
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark"
                  >
                    <i className="bi bi-github"></i> Code
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;