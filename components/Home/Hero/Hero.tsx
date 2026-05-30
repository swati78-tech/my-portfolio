const Hero = () => {
  return (
    <div id="home" className="relative min-h-screen pt-[12vh] flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_476px_at_54.8%_51.5%,rgba(168,229,253,1)_0%,rgba(244,244,254,1)_42.3%,rgba(244,244,254,1)_100.2%)] dark:bg-[radial-gradient(circle_farthest-corner_at_50.3%_47.3%,rgba(79,70,229,0.18)_0%,rgba(15,23,42,0.95)_35%,rgba(15,23,42,1)_100%)]">
      {/* content */}
      <div className="relative z-10 text-center">
        {/* sub title */}
        <div className="sm:mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-sky-100 to-cyan-100 text-sm font-semibold uppercase tracking-wide text-slate-900 shadow-lg ring-1 ring-sky-200 dark:bg-gradient-to-r dark:from-violet-900 dark:to-slate-800 dark:text-amber-100 dark:ring-violet-500 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-300 shadow-sm"></span>
            Available for opportunities
          </span>
        </div>
        {/* title */}
        <h1 className="text-4xl sm: text-5xl md:text-6xl lg: text-7xl font-bold mb-6">
          Hi, I&apos;m{' '}
          <span className="text-purple-800 dark:text-yellow-300">
            Swati Tawar
          </span>
        </h1>
        <div className="text-xl sm: text-2xl md:text-3xl text-black dark:text-white font-semibold mb-4 sm:mb-8 h-12">
          Frontend Web Developer
        </div>
        {/* description */}
        <p className="text-xl text-muted-foreground ■ dark:text-gray-200 max-w-2xl mx-auto mb-10">
          Crafting exceptional digital experiences with modern technologies.
          Passionate about building scalable applications.
        </p>
        {/* buttons */}
        {/* <div className="flex flex-col sm: flex-row gap-4 justify-center">
          <Button size={'lg'} asChild className="w-fit mx-auto sm: mx-0">
            <a href="#projects">
              <FolderOpen className="w-5 h-5 mr-2" />
              View Projects
            </a>
          </Button>
          <Button size={'lg'} asChild className="w-fit mx-auto sm: mx-0">
            <a href="/resume.pdf" download="Swati-Tawar-Resume.pdf">
              <Download className="w-5 h-5 mr-2" />
              Download CV
            </a>
          </Button>
        </div> */}
      </div>
    </div>
  );
};
export default Hero;
