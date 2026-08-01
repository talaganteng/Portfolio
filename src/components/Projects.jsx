import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
  {
    id: 1,
    title: "SiapAja!",
    category: "Web",
    description:
      "A full-stack equipment rental marketplace platform where customers can browse and rent items from vendors. Features role-based authentication (Customer & Vendor), item listings with photo uploads, ratings, and reviews system.",
    tags: ["React", "Node.js", "Express.js", "MySQL", "Vite", "REST API", "Multer"],
    image: "/siapaja.png",
    codeLink: "https://github.com/talaganteng/siapaja",
    demoLink: "https://siapaja.vercel.app",
    featured: true,
  },
  {
    id: 2,
    title: "GoLedger",
    category: "Web",
    description:
      "A full-stack financial management and accounting information system for SMF-IK built with a monorepo architecture. Features comprehensive general ledger (Buku Besar) and auxiliary ledger (Buku Kecil) dashboards, interactive financial analytics, and secure role-based authentication.",
    tags: ["React", "Node.js", "Express.js", "MariaDB", "Vite", "REST API", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    codeLink: "https://github.com/talaganteng/goledger",
    demoLink: "https://goledger.vercel.app",
    featured: true,
  }
];

const categories = ["All", "Web", "Mobile", "Desktop", "Games"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projectsData.filter(project => 
    activeCategory === "All" ? true : project.category === activeCategory
  );

  return (
    <section id="projects" className="py-20 relative z-10 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                activeCategory === cat
                  ? 'bg-brand-blue text-white shadow-md'
                  : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="glass-card flex flex-col overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    FEATURED
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded border border-gray-200 dark:border-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer Links */}
                <div className="flex gap-4 mt-auto">
                  {project.codeLink && (
                    <a 
                      href={project.codeLink} 
                      className="flex items-center text-sm font-medium text-brand-dark dark:text-gray-300 hover:text-brand-blue dark:hover:text-blue-400 transition-colors"
                    >
                      <FaGithub className="mr-2" /> Code
                    </a>
                  )}
                  {project.demoLink && (
                    <a 
                      href={project.demoLink} 
                      className="flex items-center text-sm font-medium text-brand-dark dark:text-gray-300 hover:text-brand-blue dark:hover:text-blue-400 transition-colors"
                    >
                      <FaExternalLinkAlt className="mr-2" /> Demo
                    </a>
                  )}
                </div>
              </div>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
