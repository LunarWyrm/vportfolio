import React from 'react';

export default function Project({ title, description, image, link, repo }) {
  return (
    <div className="card bg-dark text-light mb-3">
      <div className="card-body">

        {image && (
          <div className="project-image mb-3">
            {image}
          </div>
        )}

        <h5 className="card-title is-size-4 has-text-weight-bold mb-3">{title}</h5>
        <p className="card-text mb-4">{description}</p>
        
        <div className="card-buttons d-flex justify-content-between">
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              View Project
            </a>
           )}
          {repo && (
            <a href={repo} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              View Code
            </a>
           )}
        </div>
      </div>
    </div>
  );
}
