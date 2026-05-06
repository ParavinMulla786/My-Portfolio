import React from 'react';
import { useParams, Link } from 'react-router-dom';
import projects from '../data';

function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return <h2 className="text-center mt-5">Project Not Found</h2>;
  }

  return (
    <div className="container py-5">

      <h2 className="fw-bold">{project.title}</h2>

      <p className="mt-3">{project.description}</p>

      <h5>Technologies Used:</h5>
      <ul>
        {project.technologies.map((tech, index) => (
          <li key={index}>{tech}</li>
        ))}
      </ul>

      <div className="mt-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-dark me-2"
        >
          GitHub
        </a>

        <a
          href={project.deployUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Live Demo
        </a>
      </div>

      <div className="mt-4">
        <Link to="/projects" className="btn btn-outline-secondary">
          Back to Projects
        </Link>
      </div>

    </div>
  );
}

export default ProjectDetails;