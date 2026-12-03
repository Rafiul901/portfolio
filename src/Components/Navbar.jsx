import { useState } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../ThemeContext';
import image from '../assets/download.png';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  // Theme-based styles
  const styles = {
    light: {
      border: 'border-gray-200',
      bg: 'bg-white/95',
      text: 'text-gray-900',
      secondaryText: 'text-gray-700',
      hoverBg: 'hover:bg-gray-100',
    },
    amoled: {
      border: 'border-gray-900',
      bg: 'bg-black/95',
      text: 'text-gray-100',
      secondaryText: 'text-gray-300',
      hoverBg: 'hover:bg-gray-900',
    }
  };

  const currentStyle = styles[theme];

  return (
    <div className={`sticky top-0 z-50 border-b ${currentStyle.border} px-4 sm:px-8 backdrop-blur-sm ${currentStyle.bg}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Name */}
          <div className="flex items-center">
            <Link to="/#home" className="flex items-center px-0 sm:px-4 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden">
                <img src={image} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <span className={`hidden sm:inline text-lg font-bold ${currentStyle.text} ml-2`}>
                Rafiul Hasan
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={`/${link.href}`}
                className={`px-3 py-2 rounded-lg text-sm font-medium ${currentStyle.secondaryText} ${currentStyle.hoverBg} hover:text-cyan-400 transition-colors`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right side controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${currentStyle.secondaryText} ${currentStyle.hoverBg} hover:text-cyan-400 transition-colors`}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg ${currentStyle.secondaryText} ${currentStyle.hoverBg} hover:text-cyan-400 transition-colors`}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className={`lg:hidden absolute top-16 right-4 rounded-lg shadow-lg ${currentStyle.bg.replace('/95', '')} ${currentStyle.border} z-50 min-w-[200px]`}>
          <div className="py-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={`/${link.href}`}
                className={`block px-4 py-2 text-sm font-medium ${currentStyle.secondaryText} ${currentStyle.hoverBg} hover:text-cyan-400 transition-colors`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;