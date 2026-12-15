'use client';

import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollToPlugin);
}

// Height of the fixed navbar (+ a little breathing room) so sections
// don't end up hidden underneath it after scrolling.
const NAVBAR_OFFSET = 70;

/**
 * Smoothly scrolls to a section given its href ("#" or "#about", etc.)
 * using GSAP's ScrollToPlugin, with easing and an offset for the fixed navbar.
 */
export function scrollToSection(href: string) {
  if (typeof window === 'undefined') return;

  // "Home" link just scrolls back to the very top.
  if (href === '#' || href === '') {
    gsap.to(window, {
      duration: 1.1,
      ease: 'power3.inOut',
      scrollTo: { y: 0, autoKill: true },
      overwrite: 'auto',
    });
    return;
  }

  const target = document.querySelector(href);
  if (!target) return;

  gsap.to(window, {
    duration: 1.1,
    ease: 'power3.inOut',
    scrollTo: { y: target, offsetY: NAVBAR_OFFSET, autoKill: true },
    overwrite: 'auto',
  });
}

/**
 * Menangani hash yang sudah ada saat halaman dibuka serta perubahan hash
 * dari browser agar selalu berpindah dengan animasi yang sama seperti klik navbar.
 */
export function initHashNavigation() {
  if (typeof window === 'undefined') return () => {};

  const navigateToHash = () => {
    const hash = window.location.hash;
    if (!hash) return;

    // Browser dapat langsung melompat ke hash sebelum React selesai mount.
    // Kembalikan ke atas terlebih dahulu agar GSAP dapat membuat perpindahan halus.
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    requestAnimationFrame(() => scrollToSection(hash));
  };

  const initialHash = window.location.hash;
  if (initialHash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => scrollToSection(initialHash));
    });
  }

  window.addEventListener('hashchange', navigateToHash);

  return () => {
    window.removeEventListener('hashchange', navigateToHash);
  };
}
