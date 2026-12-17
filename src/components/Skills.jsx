import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa6';
import {
  SiC,
  SiCplusplus,
  SiVite,
  SiMysql,
  SiMariadb,
  SiPostgresql,
  SiExpress,
  SiChartdotjs,
  SiTailwindcss,
  SiAxios,
  SiJsonwebtokens,
  SiVercel,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const skillCategories = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Java', Icon: FaJava },
      { name: 'Python', Icon: FaPython },
      { name: 'C', Icon: SiC },
      { name: 'C++', Icon: SiCplusplus },
    ],
  },
  {
    category: 'Web Development',
    skills: [
      { name: 'HTML', Icon: FaHtml5 },
      { name: 'CSS', Icon: FaCss3Alt },
      { name: 'JavaScript', Icon: FaJs },
      { name: 'React.js', Icon: FaReact },
      { name: 'Vite', Icon: SiVite },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
      { name: 'Chart.js', Icon: SiChartdotjs },
      { name: 'Axios', Icon: SiAxios },
    ],
  },
  {
    category: 'Backend & Server',
    skills: [
      { name: 'Node.js', Icon: FaNodeJs },
      { name: 'Express.js', Icon: SiExpress },
      { name: 'PHP', Icon: FaPhp },
      { name: 'JWT Auth', Icon: SiJsonwebtokens },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MySQL', Icon: SiMysql },
      { name: 'MariaDB', Icon: SiMariadb },
      { name: 'PostgreSQL', Icon: SiPostgresql },
    ],
  },
  {
    category: 'Tools & Version Control',
    skills: [
      { name: 'Git', Icon: FaGitAlt },
      { name: 'GitHub', Icon: FaGithub },
      { name: 'VS Code', Icon: VscVscode },
      { name: 'Vercel', Icon: SiVercel },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 py-20 border-t border-border-light dark:border-border-dark"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-light dark:text-ink-dark">
            My Skills
          </h2>
        </div>

        <div className="divide-y divide-border-light dark:divide-border-dark">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <h3 className="md:col-span-4 text-sm font-semibold text-muted-light dark:text-muted-dark pt-1.5">
                {group.category}
              </h3>
              <ul className="md:col-span-8 flex flex-wrap gap-2.5">
                {group.skills.map(({ name, Icon }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-sm font-medium text-ink-light dark:text-ink-dark"
                  >
                    <Icon
                      className="w-4 h-4 shrink-0 text-accent dark:text-accent-dark"
                      aria-hidden="true"
                    />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
