import React from 'react';
import { useParams, Link } from 'react-router-dom';
import projects from '../data';

function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="container text-center py-5">
        <div className="py-5">
          <h2 className="text-danger mb-3">❌ Project Not Found</h2>
          <p className="text-muted">The project you're looking for doesn't exist or has been moved.</p>
          <Link to="/projects" className="btn btn-primary mt-3">
            ← Browse All Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Back Button */}
      <Link to="/projects" className="btn btn-outline-secondary mb-4">
        ← Back to Projects
      </Link>

      {/* Project Content */}
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Title with Badge */}
          <div className="mb-3">
            {project.category && (
              <span className="badge bg-primary mb-2 px-3 py-2">
                {project.category}
              </span>
            )}
            <h1 className="fw-bold display-5 mb-2">{project.title}</h1>
            {project.year && (
              <p className="text-muted">
                <small>📅 {project.year}</small>
              </p>
            )}
          </div>

          {/* Description */}
          <div className="bg-light p-4 rounded-3 mb-4">
            <p className="lead mb-0">{project.description}</p>
          </div>

          {/* Key Features (if available) */}
          {project.features && project.features.length > 0 && (
            <div className="mb-4">
              <h5 className="fw-bold mb-3">✨ Key Features:</h5>
              <ul className="list-unstyled">
                {project.features.map((feature, index) => (
                  <li key={index} className="mb-2">
                    ✓ {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          <div className="mb-4">
            <h5 className="fw-bold mb-3">🛠️ Technologies Used:</h5>
            <div className="d-flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span key={index} className="badge bg-primary px-3 py-2">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="d-flex gap-3 mb-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark btn-lg px-4"
              >
                📂 View Source Code
              </a>
            )}
            
            {project.deployUrl && (
              <a
                href={project.deployUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg px-4"
              >
                🚀 Live Demo
              </a>
            )}
          </div>

          {/* Additional Info */}
          {project.challenges && (
            <div className="alert alert-light border mt-4">
              <strong>💡 Challenge & Learning:</strong>
              <p className="mb-0 mt-2">{project.challenges}</p>
            </div>
          )}

          {/* Note if no live demo */}
          {!project.deployUrl && project.githubUrl && (
            <div className="alert alert-info mt-3">
              <small>🔧 Live demo coming soon! You can check the source code on GitHub.</small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;