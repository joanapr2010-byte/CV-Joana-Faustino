import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { profileInfo, projects } from '../data/cvData';

const navLinks = [
  { href: '#sobre', label: 'Sobre mim' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#formacao', label: 'Formação' },
  { href: '#competencias', label: 'Competências' },
  ...(projects.length > 0 ? [{ href: '#projetos', label: 'Projetos' }] : []),
  { href: '#contactos', label: 'Contactos' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#111918]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#111918] border-b border-white/8'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#inicio');
          }}
          className="font-display text-2xl font-normal tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3CDBD3]"
        >
          {profileInfo.name}
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-normal text-[#C5D0CD]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#FF8360] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3CDBD3]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contactos"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contactos');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#111918] bg-[#FF8360] hover:bg-[#3CDBD3] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CDBD3]"
          >
            Contactar
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-[#182523] text-white hover:border-[#3CDBD3]/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CDBD3]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="md:hidden border-t border-white/10 bg-[#111918] px-5 py-4 space-y-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="flex items-center min-h-[44px] px-2 text-base font-medium text-[#E4ECEA] hover:text-[#3CDBD3] border-b border-white/8 last:border-b-0 transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <a
              href="#contactos"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contactos');
              }}
              className="w-full inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#111918] bg-[#FF8360] hover:bg-[#3CDBD3] rounded-md transition-colors duration-150"
            >
              Contactar
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
