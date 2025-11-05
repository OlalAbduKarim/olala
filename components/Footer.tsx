
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-blue text-white py-6">
      <div className="container mx-auto px-6 text-center">
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Olal Abdu Karim. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
