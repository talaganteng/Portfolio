import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6';

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/athallah-abrar-duano',
    Icon: FaLinkedin,
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:taladuano@gmail.com',
    Icon: FaEnvelope,
    external: false,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/talaganteng',
    Icon: FaGithub,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-light dark:border-border-dark py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-light dark:text-muted-dark">
          Athallah Abrar Duano
        </p>

        <div className="flex items-center gap-1">
          {socialLinks.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-label={label}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-muted-light dark:text-muted-dark hover:text-accent dark:hover:text-accent-dark hover:bg-tint-blue dark:hover:bg-gray-800 transition-colors"
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
