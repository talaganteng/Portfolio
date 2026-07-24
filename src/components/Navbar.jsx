import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md fixed top-0 z-50 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Kiri: Logo */}
          <div className="flex-1 flex justify-start items-center">
            <span className="text-2xl font-bold text-brand-dark dark:text-white tracking-tight cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              MY PORTFOLIO<span className="text-brand-blue">.</span>
            </span>
          </div>

          {/* Tengah: Tautan Navigasi (Desktop) */}
          <div className="hidden md:flex flex-1 justify-center space-x-8 items-center">
            <a href="#home" className="nav-link text-brand-blue dark:text-blue-400 font-medium transition-colors hover:text-brand-blue/80">Home</a>
            <a href="#skills" className="nav-link font-medium text-gray-600 dark:text-gray-300 transition-colors hover:text-brand-blue dark:hover:text-blue-400">My Skills</a>
            <a href="#projects" className="nav-link font-medium text-gray-600 dark:text-gray-300 transition-colors hover:text-brand-blue dark:hover:text-blue-400">Projects</a>
            <a href="#contact" className="nav-link font-medium text-gray-600 dark:text-gray-300 transition-colors hover:text-brand-blue dark:hover:text-blue-400">Contact</a>
          </div>

          {/* Kanan: Ikon Tema & Mobile Menu Toggle */}
          <div className="flex-1 flex justify-end items-center space-x-4">
            <ThemeToggle />
            
            {/* Hamburger Button (Mobile) */}
            <button 
              onClick={toggleMenu}
              className="md:hidden p-2 text-gray-500 hover:text-brand-blue dark:text-gray-400 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 transition-all duration-300 ease-in-out origin-top shadow-lg ${
          isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          <a href="#home" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-brand-blue dark:text-blue-400 bg-blue-50 dark:bg-gray-800/50">Home</a>
          <a href="#skills" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">My Skills</a>
          <a href="#projects" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">Projects</a>
          <a href="#contact" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">Contact</a>
        </div>
      </div>
    </nav>
  );
}
