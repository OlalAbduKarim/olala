import React from 'react';
import { Experience } from '../types';

const experienceData: Experience[] = [
    {
        role: 'IT Specialist / Data Analyst',
        company: 'Good-faith C&C SACCO',
        period: 'Jan 2022 - Present',
        description: [
            'Implemented a data-driven risk management framework, reducing security incidents by 25%.',
            'Developed and enforced IT security policies, achieving 100% compliance with industry standards.',
            'Managed vulnerability assessments and led incident response, minimizing system downtime.',
            'Analyzed transactional data to identify fraudulent patterns, saving the organization from potential losses.',
        ]
    },
    {
        role: 'Data Analyst',
        company: 'Uganda Bureau of Statistics',
        period: 'Jun 2021 - Dec 2021',
        description: [
            'Processed and analyzed large-scale census data using R and Python.',
            'Created data visualizations and reports to communicate key demographic trends.',
            'Collaborated with a team to ensure data quality and integrity throughout the analysis lifecycle.',
        ]
    }
];


const ExperienceCard: React.FC<Experience> = ({ role, company, period, description }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg hover:border-l-accent-teal border-l-4 border-l-transparent">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-xl font-bold font-inter text-dark-blue dark:text-white">{role}</h3>
                <p className="text-gray-700 dark:text-gray-300 font-semibold mt-1">{company}</p>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400 font-medium bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">{period}</span>
        </div>
        <ul className="mt-4 space-y-2 text-gray-600 dark:text-gray-400 list-disc list-inside">
            {description.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    </div>
);


const ExperienceSection: React.FC = () => {
    return (
        <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800" aria-labelledby="experience-heading">
            <div className="container mx-auto px-6">
                <h2 id="experience-heading" className="text-3xl font-bold text-center mb-12 font-inter text-dark-blue dark:text-white">Professional Experience</h2>
                <div className="max-w-4xl mx-auto space-y-8 relative">
                    {/* Vertical line */}
                    <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-accent-teal/30 hidden md:block"></div>
                    {experienceData.map((exp, index) => (
                        <div key={index} className="relative pl-8 md:pl-12">
                             {/* Dot on the line */}
                             <div className="absolute left-4 top-4 w-4 h-4 bg-accent-teal rounded-full border-4 border-gray-50 dark:border-gray-800 -translate-x-1/2 hidden md:block"></div>
                            <ExperienceCard {...exp} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
