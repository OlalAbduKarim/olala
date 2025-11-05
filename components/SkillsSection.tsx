import React from 'react';
import { Skill } from '../types';

const skillsData: { category: string; skills: Skill[] }[] = [
  {
    category: 'IT Security',
    skills: [
      { name: 'Risk Assessment' },
      { name: 'Vulnerability Management' },
      { name: 'Security Policies & Compliance' },
      { name: 'Incident Response' },
      { name: 'SIEM' },
    ],
  },
  {
    category: 'Data Analysis',
    skills: [
      { name: 'Statistical Modeling' },
      { name: 'Data Visualization' },
      { name: 'Predictive Analytics' },
      { name: 'Machine Learning Concepts' },
      { name: 'ETL Processes' },
    ],
  },
  {
    category: 'Technical',
    skills: [
      { name: 'Python (Pandas, NumPy)' },
      { name: 'R' },
      { name: 'SQL' },
      { name: 'HTML/CSS & JavaScript' },
      { name: 'Google Analytics' },
    ],
  },
  {
    category: 'Professional',
    skills: [
      { name: 'Leadership' },
      { name: 'Strategic Planning' },
      { name: 'Project Management' },
      { name: 'Communication' },
      { name: 'Problem Solving' },
    ],
  },
];

const SkillCard: React.FC<{ category: string; skills: Skill[] }> = ({ category, skills }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl dark:shadow-gray-700/50 transition-shadow duration-300 transform hover:-translate-y-1">
    <h3 className="text-xl font-bold text-dark-blue dark:text-white mb-4 font-inter">{category}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span key={skill.name} className="bg-accent-teal/10 dark:bg-accent-teal/20 text-accent-teal dark:text-teal-300 text-sm font-semibold px-3 py-1 rounded-full">
          {skill.name}
        </span>
      ))}
    </div>
  </div>
);

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900" aria-labelledby="skills-heading">
      <div className="container mx-auto px-6">
        <h2 id="skills-heading" className="text-3xl font-bold text-center mb-12 font-inter text-dark-blue dark:text-white">Core Competencies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsData.map((group) => (
            <SkillCard key={group.category} category={group.category} skills={group.skills} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
