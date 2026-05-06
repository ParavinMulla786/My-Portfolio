import React from 'react';
import { Link } from 'react-router-dom';
import projects from '../data';

function Projects() {
  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-4">
        My Projects 🚀
      </h2>

      <div className="row">

        {projects.map((project) => (
          <div key={project.id} className="col-md-6 mb-4">

            <div className="card p-3 shadow-sm h-100">

              <h4>{project.title}</h4>

              <p>{project.description}</p>

              <p>
                <strong>Tech:</strong> {project.technologies.join(", ")}
              </p>

              <Link
                to={`/projects/${project.id}`}
                className="btn btn-primary btn-sm me-2"
              >
                More Details
              </Link>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark btn-sm"
              >
                GitHub
              </a>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Projects;