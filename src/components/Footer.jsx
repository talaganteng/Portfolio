import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-start items-center">
          
          {/* Left - Social Links */}
          <div className="flex space-x-6">
            <a href="https://www.linkedin.com/in/athallah-duano-362a5231b?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-blue dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:taladuano@gmail.com" className="text-gray-500 hover:text-brand-blue dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
              <span className="sr-only">Email</span>
              <FaEnvelope size={24} />
            </a>
            <a href="https://github.com/talaganteng" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-blue dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
              <span className="sr-only">GitHub</span>
              <FaGithub size={24} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
