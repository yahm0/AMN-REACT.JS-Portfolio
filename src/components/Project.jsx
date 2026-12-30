import React from 'react';
import { FaAndroid, FaApple, FaItchIo, FaSteam } from 'react-icons/fa';
import '../styles/Project.css';

const storeIcons = {
  Android: FaAndroid,
  iOS: FaApple,
  Steam: FaSteam,
  'itch.io': FaItchIo,
};

function Project({
  title,
  image,
  deployedLink,
  paperLink,
  repoLink,
  description,
  stores,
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
        {stores && (
          <div className='project-stores'>
            {Object.entries(stores).map(([name, link]) => {
              const Icon = storeIcons[name];
              return link ? (
                <a
                  key={name}
                  href={link}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`${title} on ${name}`}
                >
                  <Icon />
                </a>
              ) : (
                <span key={name} role='img' aria-label={name}>
                  <Icon />
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default React.memo(Project);
