import React from 'react';
import { Project } from '../types';
import { GithubIcon, ExternalLinkIcon, CloseIcon } from './icons/Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={project.image} alt={project.title} className="w-full h-64 object-cover rounded-t-lg" />
          <button onClick={onClose} aria-label="Close project details" className="absolute top-2 right-2 bg-gray-800/50 text-white rounded-full p-2 hover:bg-gray-800/80 transition-colors">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6">
          <h2 id="project-modal-title" className="text-3xl font-bold text-dark-blue dark:text-white font-inter mb-2">{project.title}</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech) => (
              <span key={tech} className="bg-accent-teal/10 dark:bg-accent-teal/20 text-accent-teal dark:text-teal-300 text-sm font-semibold px-3 py-1 rounded-full">
                {tech}
              </span>
            ))}
          </div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">{project.description}</p>
          <div className="flex items-center space-x-4">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-dark-blue dark:text-white hover:text-accent-teal dark:hover:text-accent-teal font-semibold transition-colors"
              >
                <ExternalLinkIcon className="w-5 h-5" />
                <span>Live Demo</span>
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-dark-blue dark:text-white hover:text-accent-teal dark:hover:text-accent-teal font-semibold transition-colors"
              >
                <GithubIcon className="w-5 h-5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
