import { FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp, FaFilePdf } from 'react-icons/fa6';

const contactLinks = [
  {
    label: 'Email',
    value: 'taladuano@gmail.com',
    href: 'mailto:taladuano@gmail.com',
    Icon: FaEnvelope,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'Athallah Abrar Duano',
    href: 'https://www.linkedin.com/in/athallah-abrar-duano',
    Icon: FaLinkedin,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/talaganteng',
    href: 'https://github.com/talaganteng',
    Icon: FaGithub,
    external: true,
  },
  {
    label: 'WhatsApp',
    value: '(+62) 851-7339-6091',
    href: 'https://wa.me/6285173396091',
    Icon: FaWhatsapp,
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 py-20 border-t border-border-light dark:border-border-dark"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-light dark:text-ink-dark">
              Contact Information
            </h2>
            <p className="mt-3 text-base text-muted-light dark:text-muted-dark leading-relaxed">
              Feel free to reach out through any of these platforms.
            </p>
            <div className="mt-6">
              <a
                href="/CV_Athallah_Abrar_Duano.pdf"
                download="CV_Athallah_Abrar_Duano.pdf"
                className="inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-lg bg-accent hover:bg-blue-700 active:bg-blue-800 dark:bg-accent-dark dark:text-gray-950 dark:hover:bg-blue-300 text-white text-sm font-semibold transition-colors"
              >
                <FaFilePdf className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download My Resume</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <ul className="divide-y divide-border-light dark:divide-border-dark rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden">
              {contactLinks.map(({ label, value, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex items-center justify-between gap-4 px-5 py-4 min-h-[56px] hover:bg-tint-blue dark:hover:bg-canvas-dark transition-colors group"
                  >
                    <span className="inline-flex items-center gap-3.5 min-w-0">
                      <Icon
                        className="w-4 h-4 shrink-0 text-accent dark:text-accent-dark"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-muted-light dark:text-muted-dark">
                        {label}
                      </span>
                    </span>
                    <span className="text-sm font-medium text-ink-light dark:text-ink-dark group-hover:text-accent dark:group-hover:text-accent-dark transition-colors truncate">
                      {value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
