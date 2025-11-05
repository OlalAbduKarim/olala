import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white bg-dark-blue" aria-labelledby="hero-heading">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://picsum.photos/seed/tech/1920/1080')" }}></div>
        <div className="relative z-10 p-6">
            <h1 id="hero-heading" className="text-4xl md:text-6xl font-extrabold mb-4 font-inter drop-shadow-lg">
                Hi, I'm Olal Abdu Karim
            </h1>
            <p className="text-xl md:text-2xl font-light mb-8 max-w-3xl mx-auto drop-shadow-md">
                An IT Specialist and Data Scientist passionate about cybersecurity and leveraging data for actionable insights.
            </p>
            <a
                href="#contact"
                className="bg-accent-teal text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition duration-300 transform hover:scale-105 inline-block"
            >
                Get in Touch
            </a>
        </div>
    </section>
  );
};

export default HeroSection;
