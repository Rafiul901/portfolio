import React from 'react';
import { useTheme } from '../ThemeContext';
import profilePhoto from '../assets/propic.jpg';
import { FileText, Facebook, Github } from 'lucide-react';

const PortfolioBanner = () => {
  const { theme } = useTheme();

  const socialLinks = {
    facebook: 'https://www.facebook.com/rafiul.dipu',
    // linkedin: 'https://linkedin.com/in/yourprofile',
    github: 'https://github.com/Rafiul901'
  };

  return (
    <div id='home' className={`relative overflow-hidden ${theme === 'light' ? 'bg-white' : 'bg-black'} py-16 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left side - Text content */}
          <div className="md:w-1/2 space-y-6">
            <h1 className={`text-4xl sm:text-5xl font-bold ${theme === 'light' ? 'text-gray-900' : 'text-gray-100'}`}>
              Hi, I'm <span className={theme === 'light' ? 'text-blue-600' : 'text-cyan-400'}>Md. Rafiul Hasan</span>
            </h1>
            <h2 className={`text-2xl sm:text-3xl font-semibold ${theme === 'light' ? 'text-blue-500' : 'text-cyan-400'}`}>
              MERN Stack Developer
            </h2>
            <p className={`text-lg ${theme === 'light' ? 'text-gray-600' : 'text-gray-300'}`}>
              Building modern web applications with MongoDB, Express, React, and Node.js.
              Passionate about creating efficient, scalable, and user-friendly solutions.
            </p>
            
            <div className="flex items-center gap-4 flex-wrap">
              {/* Social icons */}
              <div className="flex gap-3">
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer"
                  className={`p-2 rounded-full ${theme === 'light' ? 'bg-gray-100 hover:bg-gray-200' : 'bg-gray-800 hover:bg-gray-700'} transition-colors`}>
                  <Facebook className="w-5 h-5" />
                </a>
                {/* <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                  className={`p-2 rounded-full ${theme === 'light' ? 'bg-gray-100 hover:bg-gray-200' : 'bg-gray-800 hover:bg-gray-700'} transition-colors`}>
                  <Linkedin className="w-5 h-5" />
                </a> */}
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer"
                  className={`p-2 rounded-full ${theme === 'light' ? 'bg-gray-100 hover:bg-gray-200' : 'bg-gray-800 hover:bg-gray-700'} transition-colors`}>
                  <Github className="w-5 h-5" />
                </a>
              </div>
              
              {/* Resume button */}
              <a href="" target="" rel="noopener noreferrer"
                className={`flex items-center gap-2 ${theme === 'light' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-cyan-600 hover:bg-cyan-700'} text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105`}>
                <FileText className="w-5 h-5" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Right side - Profile photo */}
          <div className="md:w-1/2 flex justify-center relative">
            <div className="relative">
              {/* Glow effects */}
              <div className={`absolute -inset-4 ${theme === 'light' ? 'bg-blue-400' : 'bg-cyan-800'} rounded-full opacity-20 blur-xl animate-pulse`}></div>
              <div className={`absolute -inset-2 ${theme === 'light' ? 'bg-blue-200' : 'bg-cyan-900'} rounded-full opacity-30 blur-md`}></div>
              
              {/* Profile image - now only appears once */}
              <div className={`relative h-64 w-64 sm:h-80 sm:w-80 rounded-full overflow-hidden border-4 ${theme === 'light' ? 'border-white' : 'border-gray-900'} shadow-xl`}>
                <img 
                  src={profilePhoto} 
                  alt="Md. Rafiul Hasan" 
                  className="w-full h-full object-cover " 
                  width={320} 
                  height={320}
                />
              </div>
              
              {/* Decorative elements */}
              <div className={`absolute -bottom-4 -right-4 h-16 w-16 ${theme === 'light' ? 'bg-blue-100' : 'bg-gray-900'} rounded-full`}></div>
              <div className={`absolute -top-4 -left-4 h-12 w-12 ${theme === 'light' ? 'bg-blue-200' : 'bg-gray-800'} rounded-full`}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioBanner;