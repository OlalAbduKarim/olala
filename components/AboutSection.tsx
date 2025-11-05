import React from 'react';

const StatCard: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="text-center p-4">
        <p className="text-3xl font-bold text-accent-teal font-inter">{value}</p>
        <p className="text-gray-600 dark:text-gray-400">{label}</p>
    </div>
);


const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800" aria-labelledby="about-heading">
      <div className="container mx-auto px-6">
        <h2 id="about-heading" className="text-3xl font-bold text-center mb-12 font-inter text-dark-blue dark:text-white">About Me</h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/3 flex justify-center">
            <div className="relative group">
              <img
                src="https://picsum.photos/seed/olal/400/400"
                alt="Olal Abdu Karim"
                className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover shadow-lg border-4 border-accent-teal transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-full border-4 border-accent-teal/50 scale-110 group-hover:scale-125 opacity-0 group-hover:opacity-100 transition-all duration-300 -z-10"></div>
            </div>
          </div>
          <div className="md:w-2/3 text-center md:text-left">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              I am a results-driven IT Specialist and Data Scientist with a unique blend of expertise in cybersecurity and statistical analysis. With a Bachelor of Statistics from Makerere University, I leverage data to uncover insights, mitigate risks, and build robust security frameworks. My approach is rooted in a proactive, data-informed strategy to protect organizational assets and ensure regulatory compliance.
            </p>
             <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
                <StatCard value="2.5+" label="Years Experience" />
                <StatCard value="B.Stat" label="Makerere University" />
                <StatCard value="10+" label="Projects Completed" />
            </div>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I am passionate about creating secure digital environments and transforming complex data into actionable security intelligence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
