import React, { useState, useContext, useEffect } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { MoonIcon, SunIcon } from './icons/Icons';

const NavLink: React.FC<{ href: string; children: React.ReactNode; onClick: () => void; isActive: boolean }> = ({ href, children, onClick, isActive }) => (
  <a
    href={href}
    onClick={onClick}
    className={`block md:inline-block transition duration-300 px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-accent-teal font-bold' : 'text-white hover:text-accent-teal'}`}
    aria-current={isActive ? 'page' : undefined}
  >
    {children}
  </a>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { theme, toggleTheme } = useContext(ThemeContext);

  const navLinks = [
    { href: '#about', text: 'About' },
    { href: '#skills', text: 'Skills' },
    { href: '#experience', text: 'Experience' },
    { href: '#projects', text: 'Projects' },
    { href: '#education', text: 'Education' },
    { href: '#contact', text: 'Contact' },
  ];
  
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const allLinks = [{ href: '#home', text: 'Home' }, ...navLinks];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 80; // Offset for fixed header
      
      let currentSectionId = '';

      for (const link of allLinks) {
          const section = document.querySelector(link.href) as HTMLElement;
          if (section && section.offsetTop <= scrollPosition) {
              currentSectionId = section.id;
          }
      }
      
      // If scrolled to the very bottom, ensure the last section is active
      if ((window.innerHeight + Math.ceil(window.scrollY)) >= document.body.offsetHeight) {
        currentSectionId = 'contact';
      }

      setActiveSection(currentSectionId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Set initial state on load

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLinkClick = (hash: string) => {
    closeMenu();
    // Use timeout to allow smooth scroll to finish before scroll listener takes over
    setTimeout(() => {
       setActiveSection(hash.substring(1));
    }, 300);
  }

  return (
    <header className="bg-dark-blue/90 dark:bg-gray-900/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 shadow-md">
      <nav className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <a href="#home" onClick={() => handleLinkClick('#home')} className="text-white text-xl font-bold font-inter">
            Olal Abdu Karim
          </a>
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink 
                key={link.href} 
                href={link.href} 
                onClick={() => handleLinkClick(link.href)} 
                isActive={activeSection === link.href.substring(1)}
              >
                {link.text}
              </NavLink>
            ))}
             <button
              onClick={toggleTheme}
              className="text-white hover:text-accent-teal transition-colors duration-300 ml-4 p-2 rounded-full focus:outline-none"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            </button>
          </div>
          <div className="md:hidden flex items-center">
             <button
              onClick={toggleTheme}
              className="text-white hover:text-accent-teal transition-colors duration-300 mr-2 p-2 rounded-full focus:outline-none"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden mt-4">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <NavLink 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => handleLinkClick(link.href)}
                  isActive={activeSection === link.href.substring(1)}
                >
                  {link.text}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;