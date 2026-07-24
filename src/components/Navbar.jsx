import ThemeToggle from './ThemeToggle';
import { Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md fixed top-0 z-50 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-brand-dark dark:text-white tracking-tight">
              MY PORTFOLIO<span className="text-brand-blue">.</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#home" className="nav-link text-brand-blue dark:text-blue-400">Home</a>
            <a href="#skills" className="nav-link">My Skills</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <ThemeToggle />
            <button className="p-2 text-gray-500 hover:text-brand-blue dark:text-gray-400">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
