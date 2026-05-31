import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, PhoneCall, Terminal } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  openLeadModal: () => void;
  openAdminModal: () => void;
}

export default function Navbar({ darkMode, setDarkMode, openLeadModal, openAdminModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Our Process', href: '#process' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? darkMode
            ? 'bg-[#020617]/40 border-b border-white/5 backdrop-blur-md shadow-lg shadow-black/10'
            : 'bg-white/40 border-b border-slate-900/5 backdrop-blur-md shadow-md shadow-slate-100/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 group">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-tech-cyan text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className={`font-display text-xl sm:text-2xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                BConnect<span className="text-blue-500">.</span>
              </span>
              <span className="text-[9px] -mt-1 font-mono tracking-widest text-slate-400 font-semibold group-hover:text-blue-500 transition-colors uppercase">
                TECHNOLOGIES
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all hover:-translate-y-0.5 ${
                  darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                    : 'text-slate-650 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Buttons & Toggles */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Dark mode switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl transition-all ${
                darkMode
                  ? 'bg-slate-900 border border-slate-800 text-yellow-400 hover:bg-slate-800'
                  : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Admin trigger button disguised as developer terminal access */}
            <button
              onClick={openAdminModal}
              className={`p-2.5 rounded-xl transition-all ${
                darkMode
                  ? 'bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-blue-400 hover:bg-slate-800'
                  : 'bg-slate-100/60 border border-slate-200 text-slate-500 hover:text-blue-600 hover:bg-slate-250'
              }`}
              title="Lead Dashboard Viewer"
            >
              <Terminal className="w-4 h-4" />
            </button>

            {/* Premium action Call and Consultation buttons */}
            <a
              href="tel:+919966338188"
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                darkMode
                  ? 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                  : 'bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-150'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
              <span>Call Owner</span>
            </a>

            <button
              onClick={openLeadModal}
              className="relative overflow-hidden group px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-tech-cyan hover:from-blue-700 hover:to-cyan-600 shadow-md shadow-blue-500/20 active:scale-95 transition-all"
            >
              <span className="relative z-10">Free Consultation</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white/10 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Hamburguer & Theme Toggle */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-all ${
                darkMode ? 'bg-slate-900 text-yellow-400' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={openAdminModal}
              className={`p-2 rounded-lg transition-all ${
                darkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-500'
              }`}
              title="Leads Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-all ${
                darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`lg:hidden border-t ${
              darkMode ? 'bg-dark-deep border-slate-800/80' : 'bg-white border-slate-200'
            }`}
          >
            <div className="px-4 pt-2 pb-6 space-y-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-base font-medium ${
                    darkMode
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-dashed border-slate-200 dark:border-slate-800/85">
                <a
                  href="tel:+919966338188"
                  className={`flex items-center justify-center gap-1.5 py-3 rounded-xl text-sm font-medium border ${
                    darkMode
                      ? 'border-slate-800 bg-slate-900 text-slate-300'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <PhoneCall className="w-4 h-4 text-blue-500" />
                  <span>Call Owner</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    openLeadModal();
                  }}
                  className="py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-tech-cyan text-center"
                >
                  Free Consult
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
