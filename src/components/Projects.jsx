import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
  {
    id: 1,
    title: 'SiapAja!',
    category: 'Web',
    description:
      'A full-stack equipment rental marketplace platform where customers can browse and rent items from vendors. Features role-based authentication (Customer & Vendor), item listings with photo uploads, ratings, and reviews system.',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'Vite', 'REST API', 'Multer'],
    image: '/siapaja.png',
    codeLink: 'https://github.com/talaganteng/siapaja',
    demoLink: 'https://siapaja.vercel.app',
    featured: true,
  },
  {
    id: 2,
    title: 'GoLedger',
    category: 'Web',
    description:
      'A full-stack financial management and accounting information system for SMF-IK built with a monorepo architecture. Features comprehensive general ledger (Buku Besar) and auxiliary ledger (Buku Kecil) dashboards, interactive financial analytics, and secure role-based authentication.',
    tags: ['React', 'Node.js', 'Express.js', 'MariaDB', 'Vite', 'REST API', 'Tailwind CSS'],
    image: '/goledger.jpg',
    codeLink: 'https://github.com/talaganteng/goledger',
    demoLink: 'https://goledger-rho.vercel.app/',
    featured: true,
  },
];

const categories = ['All', 'Web', 'Mobile', 'Desktop', 'Games'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projectsData.filter((project) =>
    activeCategory === 'All' ? true : project.category === activeCategory
  );

  return (
    <section
      id="projects"
      className="scroll-mt-16 py-20 border-t border-border-light dark:border-border-dark"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-light dark:text-ink-dark">
            Projects
          </h2>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent text-white dark:bg-accent-dark dark:text-gray-950'
                      : 'bg-surface-light dark:bg-surface-dark text-muted-light dark:text-muted-dark border border-border-light dark:border-border-dark hover:bg-tint-blue hover:text-accent dark:hover:bg-gray-800 dark:hover:text-ink-dark'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-10 text-center">
            <p className="text-base font-medium text-ink-light dark:text-ink-dark">
              No {activeCategory} projects published yet.
            </p>
            <p className="mt-1 text-sm text-muted-light dark:text-muted-dark">
              Select another category or view all available projects.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-5 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-border-light dark:border-border-dark text-sm font-medium text-ink-light dark:text-ink-dark hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-light dark:border-border-dark bg-gray-100 dark:bg-gray-800">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    width="640"
                    height="400"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="text-xl font-bold text-ink-light dark:text-ink-dark">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="font-mono text-xs font-medium text-accent dark:text-accent-dark shrink-0">
                        Featured
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-muted-light dark:text-muted-dark leading-relaxed mb-5 flex-grow">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-tint-blue dark:bg-canvas-dark text-blue-800 dark:text-muted-dark border border-border-light dark:border-border-dark"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-6 pt-4 border-t border-border-light dark:border-border-dark mt-auto">
                    {project.codeLink && (
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
                      >
                        <FaGithub className="w-4 h-4" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demoLink && (
                      <a
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-ink-light dark:text-ink-dark hover:text-accent dark:hover:text-accent-dark transition-colors"
                      >
                        <FaExternalLinkAlt className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
