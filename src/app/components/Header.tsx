import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { ContactModal } from './ContactModal';
import { LeiXLogo } from './LeiXLogo';
import { useTheme } from '../context/ThemeContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrolledBg = isDark
    ? 'bg-black/80 backdrop-blur-xl border-b border-white/10'
    : 'bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm';

  const navLinkClass = isDark
    ? 'text-gray-300 hover:text-white transition-colors duration-200'
    : 'text-gray-900 hover:text-[#0D94F7] transition-colors duration-200';

  const mobileBg = isDark
    ? 'bg-black/95 backdrop-blur-xl border-t border-white/10'
    : 'bg-white border-t border-gray-200 shadow-md';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? scrolledBg : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-16">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-8 lg:gap-16">
              <div className="flex items-center">
                <LeiXLogo className="h-7 sm:h-8 lg:h-9 w-auto" light={!isDark} />
              </div>

              <nav className="hidden lg:flex items-center gap-8">
                {['Features', 'Benefits', 'Security', 'Enterprise', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className={`transition-colors text-sm ${navLinkClass}`}
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isDark
                    ? 'bg-white/10 hover:bg-white/20 text-yellow-300'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {isDark ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>

              {/* CTA — desktop */}
              <div className="hidden lg:block">
                <button
                  onClick={() => setModalOpen(true)}
                  className="px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-sm hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
                >
                  Get In Touch
                </button>
              </div>

              {/* Hamburger — mobile */}
              <button
                className={`lg:hidden w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${
                  isDark ? 'text-white hover:bg-white/10' : 'text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden ${mobileBg}`}>
            <nav className="flex flex-col gap-4 p-6">
              {['Features', 'Benefits', 'Security', 'Enterprise', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm transition-colors ${navLinkClass}`}
                >
                  {item}
                </a>
              ))}
              <button
                onClick={() => { setModalOpen(true); setIsMobileMenuOpen(false); }}
                className="mt-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-sm"
              >
                Get In Touch
              </button>
            </nav>
          </div>
        )}
      </header>

      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Get in Touch" />
    </>
  );
}
