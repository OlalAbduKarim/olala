import React, { useState } from 'react';
import { Project } from '../types';
import ProjectModal from './ProjectModal';

const projectsData: Project[] = [
  {
    image: 'https://picsum.photos/seed/project1/600/400',
    title: 'Cybersecurity Threat Dashboard',
    description: 'A real-time dashboard visualizing cybersecurity threats and incidents. Built with Python for data processing and React for the frontend, it provides actionable insights for security teams.',
    technologies: ['React', 'Python', 'D3.js', 'SIEM API'],
  },
  {
    image: 'https://picsum.photos/seed/project2/600/400',
    title: 'Fraud Detection System',
    description: 'A machine learning model that analyzes transactional data to identify and flag potentially fraudulent activities, significantly reducing financial losses for the organization.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'SQL'],
  },
  {
    image: 'https://picsum.photos/seed/project3/600/400',
    title: 'Automated Compliance Reporting',
    description: 'An automated system that generates compliance reports based on IT security policies. It streamlines the auditing process and ensures continuous adherence to regulatory standards.',
    technologies: ['Python', 'SQL', 'Jinja2', 'Docker'],
  },
  {
    image: 'https://picsum.photos/seed/project4/600/400',
    title: 'Data Analysis Portfolio',
    description: 'A collection of data analysis projects showcasing skills in statistical modeling, data visualization, and predictive analytics using various datasets.',
    technologies: ['R', 'Jupyter Notebook', 'Tableau', 'Google Analytics'],
  },
];

const ProjectCard: React.FC<{ project: Project; onCardClick: (project: Project) => void }> = ({ project, onCardClick }) => (
    <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden group cursor-pointer transform hover:-translate-y-2 transition-all duration-300"
        onClick={() => onCardClick(project)}
    >
        <div className="relative">
            <img src={project.image} alt={project.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg font-bold">View Details</span>
            </div>
        </div>
        <div className="p-6">
            <h3 className="text-xl font-bold font-inter text-dark-blue dark:text-white mb-2">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 truncate">{project.description}</p>
            <div className="flex flex-wrap gap-2">
                 {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="bg-accent-teal/10 dark:bg-accent-teal/20 text-accent-teal dark:text-teal-300 text-xs font-semibold px-2.5 py-1 rounded-full">
                        {tech}
                    </span>
                ))}
            </div>
        </div>
    </div>
);

const ProjectsSection: React.FC = () => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const openModal = (project: Project) => {
        setSelectedProject(project);
    };

    const closeModal = () => {
        setSelectedProject(null);
    };

    return (
        <>
            <section id="projects" className="py-20 bg-white dark:bg-gray-900" aria-labelledby="projects-heading">
                <div className="container mx-auto px-6">
                    <h2 id="projects-heading" className="text-3xl font-bold text-center mb-12 font-inter text-dark-blue dark:text-white">Featured Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                        {projectsData.map((project, index) => (
                            <ProjectCard key={index} project={project} onCardClick={openModal} />
                        ))}
                    </div>
                </div>
            </section>
            <ProjectModal project={selectedProject} onClose={closeModal} />
        </>
    );
};

export default ProjectsSection;
