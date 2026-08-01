import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa6';
import { SiC, SiCplusplus, SiVite, SiMysql, SiMariadb, SiPostgresql, SiExpress, SiChartdotjs, SiTailwindcss, SiAxios, SiJsonwebtokens, SiVercel } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const iconClass = "w-10 h-10 mb-3 text-brand-blue dark:text-blue-400";

const skillCategories = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Java", icon: <FaJava className={iconClass} /> },
      { name: "Python", icon: <FaPython className={iconClass} /> },
      { name: "C", icon: <SiC className={iconClass} /> },
      { name: "C++", icon: <SiCplusplus className={iconClass} /> },
    ]
  },
  {
    category: "Web Development",
    skills: [
      { name: "HTML", icon: <FaHtml5 className={iconClass} /> },
      { name: "CSS", icon: <FaCss3Alt className={iconClass} /> },
      { name: "JavaScript", icon: <FaJs className={iconClass} /> },
      { name: "React.js", icon: <FaReact className={iconClass} /> },
      { name: "Vite", icon: <SiVite className={iconClass} /> },
    ]
  },
  {
    category: "Backend & Server",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className={iconClass} /> },
      { name: "Express.js", icon: <SiExpress className={iconClass} /> },
      { name: "PHP", icon: <FaPhp className={iconClass} /> },
    ]
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL", icon: <SiMysql className={iconClass} /> },
      { name: "MariaDB", icon: <SiMariadb className={iconClass} /> },
      { name: "PostgreSQL", icon: <SiPostgresql className={iconClass} /> },
    ]
  },
  {
    category: "Tools & Version Control",
    skills: [
      { name: "Git", icon: <FaGitAlt className={iconClass} /> },
      { name: "GitHub", icon: <FaGithub className={iconClass} /> },
      { name: "VS Code", icon: <VscVscode className={iconClass} /> },
    ]
  },
  {
    category: "Tambahan",
    skills: [
      { name: "Chart.js", icon: <SiChartdotjs className={iconClass} /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className={iconClass} /> },
      { name: "Axios", icon: <SiAxios className={iconClass} /> },
      { name: "JWT Auth", icon: <SiJsonwebtokens className={iconClass} /> },
      { name: "Vercel", icon: <SiVercel className={iconClass} /> },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative z-10 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-brand-dark dark:text-white mb-16">My Skills</h2>
        
        <div className="space-y-16">
          {skillCategories.map((group, index) => (
            <div key={index} className="flex flex-col items-center">
              <h3 className="text-2xl font-semibold text-brand-dark dark:text-white mb-8 border-b-2 border-brand-blue/30 pb-2 inline-block">
                {group.category}
              </h3>
              <div className="flex flex-wrap justify-center gap-6">
                {group.skills.map((skill, idx) => (
                  <div 
                    key={idx} 
                    className="w-32 h-32 flex flex-col items-center justify-center glass-card hover:-translate-y-1"
                  >
                    {skill.icon}
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200 tracking-wide text-center px-2">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
