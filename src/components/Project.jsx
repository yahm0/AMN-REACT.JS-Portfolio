import React from 'react';
import '../styles/Project.css';

function Project({
  title,
  image,
  deployedLink,
  paperLink,
  repoLink,
  description,
}) {
  return (
    <div className='project'>
      {image && <img src={image} alt={title} loading='lazy' />}
      <h3>{title}</h3>
      {description && <p className='project-description'>{description}</p>}
      <div className='project-links'>
        {deployedLink && (
          <a href={deployedLink} target='_blank' rel='noopener noreferrer'>
            View Site
          </a>
        )}
        {paperLink && (
          <a href={paperLink} target='_blank' rel='noopener noreferrer'>
            Read the Paper
          </a>
        )}
        {repoLink && (
          <a href={repoLink} target='_blank' rel='noopener noreferrer'>
            View Repository
          </a>
        )}
      </div>
    </div>
  );
}

export default React.memo(Project);
