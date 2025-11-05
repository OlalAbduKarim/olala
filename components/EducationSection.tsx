import React from 'react';
import { EducationItem } from '../types';

const educationData: EducationItem[] = [
    {
        degree: 'Bachelor of Statistics',
        institution: 'Makerere University',
        period: '2017 - 2021'
    },
    {
        degree: 'Certified in Cybersecurity (CC)',
        institution: '(ISC)² - (In Progress)',
        period: 'Expected 2024'
    },
     {
        degree: 'Google Data Analytics Professional Certificate',
        institution: 'Coursera',
        period: 'Completed 2022'
    }
];

const EducationCard: React.FC<EducationItem> = ({degree, institution, period}) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border-l-4 border-accent-teal">
        <h3 className="text-xl font-bold font-inter text-dark-blue dark:text-white">{degree}</h3>
        <p className="text-gray-700 dark:text-gray-300 font-semibold mt-1">{institution}</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{period}</p>
    </div>
);

const EducationSection: React.FC = () => {
    return (
        <section id="education" className="py-20 bg-gray-50 dark:bg-gray-800" aria-labelledby="education-heading">
            <div className="container mx-auto px-6">
                <h2 id="education-heading" className="text-3xl font-bold text-center mb-12 font-inter text-dark-blue dark:text-white">Education & Certifications</h2>
                <div className="max-w-3xl mx-auto grid grid-cols-1 gap-8">
                    {educationData.map((item, index) => (
                        <EducationCard key={index} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default EducationSection;
