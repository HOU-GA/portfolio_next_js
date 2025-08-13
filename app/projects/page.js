import React from 'react';
import './projects.css';
import projectData from './projectData'; // Supprimez les {} car c'est un export default

const Projects = () => {
  return (
    <div className='pageproject'>
      <h1 className="projects-title">Mes Projets</h1>
      
      <div className="projects-grid">
        {projectData.map((project) => (
          <div key={project.id} className="project-card">
            <div className="card-header">
              <h2>{project.title}</h2>
              <div className="technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
            
            <p className="project-description">{project.description}</p>
            
            <div className="card-footer">
              <a 
                href={project.githubLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="github-link"
              >
                Voir le code
              </a>
              <div className="features">
                {project.features.map((feature, index) => (
                  <span key={index} className="feature-tag">✓ {feature}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;