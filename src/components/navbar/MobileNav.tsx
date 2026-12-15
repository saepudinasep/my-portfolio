import Link from 'next/link';
import { navLinks } from './Navbar';
import { scrollToSection } from '@/lib/smoothScroll';
import { useLanguage } from '../language/LanguageProvider';

interface MobileNavProps {
  navOpen: boolean;
  activeHref: string;
  onLinkClick?: () => void;
}

export default function MobileNav({ navOpen, activeHref, onLinkClick }: MobileNavProps) {
  const { t } = useLanguage();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href);
    onLinkClick?.();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`
          fixed inset-0 z-40 lg:hidden
          bg-background/70 backdrop-blur-sm
          transition-all duration-500
          ${navOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
        `}
      />

      {/* Mobile Navigation */}
      <aside
        className={`
          fixed top-0 right-0 z-50 h-full
          w-[80%] sm:w-[60%] lg:hidden
          bg-surface/95 backdrop-blur-md
          border-l border-border
          flex flex-col items-center justify-center
          space-y-2 px-6
          transition-all duration-500
          ${navOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <ul>
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`
                    block w-full text-center
                    py-4 px-6 rounded-lg
                    text-lg font-medium
                    border
                    transition-all duration-300
                    hover:bg-primary/10
                    hover:text-primary
                    hover:border-border
                    ${
                      isActive
                        ? 'bg-primary/10 text-primary border-primary/30'
                        : 'text-text border-transparent'
                    }
                  `}
                >
                  {t.nav[link.key]}
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}
