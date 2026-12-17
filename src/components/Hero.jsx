export default function Hero() {
  return (
    <section id="home" className="scroll-mt-16 pt-14 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-ink-light dark:text-ink-dark leading-[1.15]">
              Athallah Abrar Duano
            </h1>
            <p className="mt-3 text-lg sm:text-xl font-medium text-accent dark:text-accent-dark">
              Undergraduate Informatics Student at UPN &quot;Veteran&quot; Jakarta
            </p>
            <p className="mt-5 text-base sm:text-lg text-muted-light dark:text-muted-dark leading-relaxed max-w-xl">
              An Informatics student at Universitas Pembangunan Nasional &quot;Veteran&quot; Jakarta
              with a strong passion for software engineering, modern web technologies, and backend
              development. Always eager to explore new tools and build efficient solutions for
              real-world problems.
            </p>
            <div className="mt-8">
              <a
                href="#projects"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg bg-accent hover:bg-blue-700 active:bg-blue-800 dark:bg-accent-dark dark:text-gray-950 dark:hover:bg-blue-300 text-white text-sm font-semibold transition-colors"
              >
                View My Work
              </a>
            </div>
          </div>

          <div className="md:col-span-5 order-1 md:order-2 flex justify-start md:justify-end">
            <div className="w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-2xl overflow-hidden border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
              <img
                src="/profile.jpg"
                alt="Athallah Abrar Duano"
                width="288"
                height="288"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
