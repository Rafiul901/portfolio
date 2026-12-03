import React, { useState } from 'react';
import { useTheme } from '../ThemeContext';
import profilePhoto from '../assets/propic.jpg';
import { FileText } from 'lucide-react';
import SocialLinks from './SocialLinks';
import { profile } from '../data/profile';

const PortfolioBanner = () => {
  const { theme } = useTheme();

  const [resumeNotice, setResumeNotice] = useState(false);
  const resumeClass = `flex items-center gap-2 ${theme === 'light' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-cyan-600 hover:bg-cyan-700'} text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer`;

  return (
    <div id='home' className={`relative overflow-hidden ${theme === 'light' ? 'bg-white' : 'bg-black'} py-16 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left side - Text content */}
          <div className="md:w-1/2 space-y-6">
            <h1 className={`text-4xl sm:text-5xl font-bold ${theme === 'light' ? 'text-gray-900' : 'text-gray-100'}`}>
              Hi, I'm <span className={theme === 'light' ? 'text-blue-600' : 'text-cyan-400'}>{profile.name}</span>
            </h1>
            <h2 className={`text-2xl sm:text-3xl font-semibold ${theme === 'light' ? 'text-blue-500' : 'text-cyan-400'}`}>
              {profile.title}
            </h2>
            <p className={`text-lg ${theme === 'light' ? 'text-gray-600' : 'text-gray-300'}`}>
              Building full-stack web applications with Next.js, React, TypeScript, Node.js,
              Express, PostgreSQL, Prisma and MongoDB. I also work as a freelance short-form video editor.
            </p>
            
            <div className="flex items-center gap-4 flex-wrap">
              <SocialLinks className={`p-2 rounded-full ${theme === 'light' ? 'bg-gray-100 hover:bg-gray-200' : 'bg-gray-800 hover:bg-gray-700'} transition-colors`} />

              {/* Resume button */}
              {profile.resumeUrl ? (
                <a href={profile.resumeUrl} download="Md-Rafiul-Hasan-Resume.pdf" className={resumeClass}>
                  <FileText className="w-5 h-5" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button type="button" onClick={() => setResumeNotice(true)} className={resumeClass}>
                  <FileText className="w-5 h-5" />
                  <span>Resume</span>
                </button>
              )}
            </div>
            {resumeNotice && (
              <p role="status" className={theme === 'light' ? 'text-gray-600' : 'text-gray-300'}>
                My resume is being updated. Please check back soon.
              </p>
            )}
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
                  className="w-full h-full object-cover object-top"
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