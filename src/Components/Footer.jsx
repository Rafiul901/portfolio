import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import { Facebook, Github } from "lucide-react";

const Footer = () => {
  const { theme } = useTheme();

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/Rafiul901", // Replace with your actual GitHub
      icon: (
      <Github></Github>
      )
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/rafiul.dipu", // Replace with your actual Facebook
      icon: (
   <Facebook></Facebook>
      )
    }
  ];

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  // Theme-based styles
  const getBackgroundClass = () => {
    return theme === 'light' 
      ? 'bg-gray-50 border-t border-gray-200' 
      : 'bg-black border-t border-gray-800';
  };

  const getTextClass = () => {
    return theme === 'light' ? 'text-gray-900' : 'text-white';
  };

  const getSecondaryTextClass = () => {
    return theme === 'light' ? 'text-gray-600' : 'text-gray-300';
  };

  const getLinkHoverClass = () => {
    return theme === 'light' 
      ? 'hover:text-blue-600' 
      : 'hover:text-cyan-400';
  };

  const getSocialHoverClass = () => {
    return theme === 'light' 
      ? 'hover:text-blue-600' 
      : 'hover:text-cyan-400';
  };

  return (
    <footer className={`${getBackgroundClass()} ${getTextClass()}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          
          {/* Quick Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`${getSecondaryTextClass()} transition-colors duration-300 ${getLinkHoverClass()}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${getSecondaryTextClass()} transition-colors duration-300 ${getSocialHoverClass()}`}
                title={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
          <p className={`${getSecondaryTextClass()} text-sm`}>
            © 2025 Md. Rafiul Hasan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;