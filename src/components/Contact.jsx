import { FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp, FaFilePdf } from 'react-icons/fa6';

export default function Contact() {
  return (
    <section id="contact" className="py-20 relative z-10 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        
        {/* Contact Information Card */}
        <div className="glass-card relative p-8 md:p-12 max-w-xl w-full">

          <h2 className="text-3xl font-serif font-bold text-brand-dark dark:text-white mb-4">Contact Information</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            Feel free to reach out through any of these platforms.
          </p>

          <div className="flex flex-col gap-4">
            {/* Email */}
            <a 
              href="mailto:taladuano@gmail.com" 
              className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-700/50 border border-gray-200 dark:border-gray-700 transition-colors duration-300 group"
            >
              <FaEnvelope className="text-yellow-500 text-xl group-hover:scale-110 transition-transform" />
              <span className="font-medium text-brand-dark dark:text-gray-200">taladuano@gmail.com</span>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/athallah-duano-362a5231b?utm_source=share_via&utm_content=profile&utm_medium=member_ios" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-700/50 border border-gray-200 dark:border-gray-700 transition-colors duration-300 group"
            >
              <FaLinkedin className="text-yellow-500 text-xl group-hover:scale-110 transition-transform" />
              <span className="font-medium text-brand-dark dark:text-gray-200">LinkedIn</span>
            </a>

            {/* GitHub */}
            <a 
              href="https://github.com/talaganteng" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-700/50 border border-gray-200 dark:border-gray-700 transition-colors duration-300 group"
            >
              <FaGithub className="text-yellow-500 text-xl group-hover:scale-110 transition-transform" />
              <span className="font-medium text-brand-dark dark:text-gray-200">GitHub</span>
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/6285173396091" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-700/50 border border-gray-200 dark:border-gray-700 transition-colors duration-300 group"
            >
              <FaWhatsapp className="text-yellow-500 text-xl group-hover:scale-110 transition-transform" />
              <span className="font-medium text-brand-dark dark:text-gray-200">(+62) 851-7339‑6091</span>
            </a>

            {/* Resume */}
            <a 
              href="/CV_Athallah_Abrar_Duano.pdf" 
              download="CV_Athallah_Abrar_Duano.pdf"
              className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-800/50 dark:hover:bg-gray-700/50 border border-gray-200 dark:border-gray-700 transition-colors duration-300 group"
            >
              <FaFilePdf className="text-yellow-500 text-xl group-hover:scale-110 transition-transform" />
              <span className="font-medium text-brand-dark dark:text-gray-200">Download My Resume</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
