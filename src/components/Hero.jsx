export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden relative">
      {/* Background decoration (Abstract shapes similar to reference) */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-brand-light rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob dark:bg-gray-800 dark:mix-blend-normal"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 dark:bg-gray-800/50 dark:mix-blend-normal"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className="order-2 md:order-1 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-dark to-brand-blue dark:from-white dark:to-blue-400 leading-tight mb-4 py-2">
              Athallah Abrar Duano
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300 mb-6">
              Undergraduate Informatics Student at UPN &quot;Veteran&quot; Jakarta
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
              An Informatics student at Universitas Pembangunan Nasional &quot;Veteran&quot; Jakarta with a strong passion for software engineering, modern web technologies, and backend development. Always eager to explore new tools and build efficient solutions for real-world problems.
            </p>
            <div className="flex space-x-4">
              <a href="#projects" className="btn-primary">
                View My Work
              </a>
            </div>
          </div>

          {/* Right Column - Image */}
            <div className="relative flex justify-center items-center">
              <div className="relative rounded-full overflow-hidden shadow-2xl bg-white dark:bg-gray-800 p-2 border-4 border-white dark:border-gray-800 w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 z-10">
                <img 
                  src="/profile.jpg" 
                  alt="Athallah Abrar Duano" 
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              {/* Geometric accents */}
              <div className="absolute -z-0 bottom-4 right-8 md:right-16 w-32 h-32 bg-brand-light dark:bg-gray-700 rounded-full mix-blend-multiply dark:mix-blend-normal"></div>
              <div className="absolute -z-0 top-4 left-8 md:left-16 w-24 h-24 bg-blue-100 dark:bg-gray-800 rounded-full mix-blend-multiply dark:mix-blend-normal"></div>
            </div>

        </div>
      </div>
    </section>
  );
}
