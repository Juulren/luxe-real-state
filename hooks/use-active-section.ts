'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Hook to track the active section based on scroll position and URL hash.
 * @param itemHrefs - Array of hrefs to track (including hashes).
 * @returns The href of the active section.
 */
export function useActiveSection(itemHrefs: string[]) {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState('');

  useEffect(() => {
    // Handle initial hash
    setActiveHash(window.location.hash);

    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };

    const handleScroll = () => {
      // Find sections that have IDs matching our hashes
      const sections = itemHrefs
        .filter(href => href.includes('#'))
        .map(href => {
          const id = href.split('#')[1];
          return document.getElementById(id);
        })
        .filter((el): el is HTMLElement => el !== null);

      let currentSectionId = '';
      const scrollPosition = window.scrollY + 200; // Offset for header

      sections.forEach(section => {
        if (scrollPosition >= section.offsetTop) {
          currentSectionId = section.id;
        }
      });

      if (currentSectionId) {
        setActiveHash('#' + currentSectionId);
      } else if (window.scrollY < 100) {
        setActiveHash('');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [itemHrefs]);

  return (href: string) => {
    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      return pathname === path && activeHash === '#' + hash;
    }
    // For regular paths, only match if there's no active hash on that page
    return pathname === href && (activeHash === '' || !itemHrefs.some(h => h.startsWith(pathname + '#')));
  };
}
