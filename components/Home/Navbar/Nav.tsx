import Logo from '@/components/Helper/Logo';
import ThemeToggler from '@/components/Helper/ThemeToggler';
import { Navlinks } from '@/constant/constants';
import { Download } from 'lucide-react';
import Link from 'next/link';

const Nav = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[12vh] w-full bg-white/80 dark:bg-slate-950/85 backdrop-blur-xl shadow-sm border-b border-slate-200/40 dark:border-slate-800/50 transition-all duration-200">
      <div className="flex items-center h-full justify-between w-[90%] xl:w-[80%] mx-auto">
        <Logo />
        <div className="hidden lg:flex items-center space-x-10">
          {Navlinks.map((link, index) => {
            return (
              <Link
                key={index}
                href={link.href}
                className="dark:text-white text-black hover:text-yellow-500 dark:hover:text-yellow-200 font-semibold transition-all duration-200"
              >
                <p>{link.name}</p>
              </Link>
            );
          })}
        </div>
        {/* buttons */}
        <div className="flex items-center space-x-4">
          <a
            href="/resume.pdf"
            download="Swati-Tawar-Resume.pdf"
            className="box-border relative z-20 inline-flex items-center justify-center w-auto px-6 sm:px-8 py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-indigo-600 rounded-md cursor-pointer group ring-offset-2 ring-1 ring-indigo-300 ring-offset-indigo-200 hover:ring-offset-indigo-500 ease focus:outline-none"
          >
            <span className="relative z-20 flex items-center space-x-2 text-sm">
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </span>
          </a>
          <ThemeToggler />
        </div>
        <div className="hidden lg:flex items-center"></div>
      </div>
    </div>
  );
};

export default Nav;
