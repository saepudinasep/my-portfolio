'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';
import LinkButton from '../ui/LinkButton';
import { LuDownload, LuMenu, LuX } from 'react-icons/lu';
import MobileNav from './MobileNav';
import { initHashNavigation, scrollToSection } from '@/lib/smoothScroll';
import ThemeToggle from '../theme/ThemeToggle';
import LanguageToggle from '../language/LanguageToggle';
import { useLanguage } from '../language/LanguageProvider';

export const navLinks = [
  { key: 'home', href: '#' },
  { key: 'about', href: '#about' },
  { key: 'projects', href: '#projects' },
  { key: 'experience', href: '#experience' },
  { key: 'testimonials', href: '#testimonials' },
  { key: 'contact', href: '#contact' },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#');
  const { t } = useLanguage();

  useEffect(() => {
    const cleanupHashNavigation = initHashNavigation();

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const activationLine = window.innerHeight * 0.35;
      let currentHref = '#';

      navLinks.forEach((link) => {
        const sectionId = link.href === '#' ? 'home' : link.href.slice(1);
        const section = document.getElementById(sectionId);

        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentHref = link.href;
        }
      });

      setActiveHref(currentHref);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      cleanupHashNavigation();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-60 transition-all duration-300 ${scrolled ? 'backdrop-blur-xl' : 'bg-transparent'}`}
      >
        <div className='w-[95%] lg:w-[90%] mx-auto h-16 flex items-center justify-between'>
          {/* logo */}
          <Logo />

          {/* desktop nav */}
          <ul className='hidden lg:flex items-center gap-1 py-2.5 px-1 rounded-full bg-surface/60 backdrop-blur-xl border border-border'>
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-text-soft hover:text-primary hover:bg-surface'
                    }`}
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className='hidden lg:flex items-center gap-3'>
            <LanguageToggle />
            <ThemeToggle />
            <LinkButton
              iconPosition='left'
              icon={LuDownload}
              rounded
              text={t.nav.downloadCV}
              href='/documents/cv.pdf'
              download
            />
          </div>
          <div className='flex items-center gap-2 lg:hidden'>
            <LanguageToggle />
            <ThemeToggle />
            <button
              className='z-50 w-10 h-10 rounded-lg flex items-center justify-center border border-border bg-surface/60 text-text hover:border-primary hover:text-primary transition'
              onClick={() => setNavOpen(!navOpen)}
            >
              {navOpen ? <LuX size={22} /> : <LuMenu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <MobileNav
        navOpen={navOpen}
        activeHref={activeHref}
        onLinkClick={() => setNavOpen(false)}
      />
    </>
  );
}
