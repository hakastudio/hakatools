'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down more than 350px
      if (window.scrollY > 350) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      type="button"
      aria-label="Back to top / Kembali ke atas"
      className={`fixed bottom-5 right-3.5 sm:bottom-6 sm:right-6 z-50 p-2.5 sm:p-3.5 rounded-2xl transition-all duration-300 shadow-xl shadow-orange-600/30 group ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      } bg-orange-600 hover:bg-orange-500 text-white border-2 border-orange-500/80 hover:scale-110 active:scale-95 cursor-pointer`}
    >
      <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-white stroke-[2.5] transition-transform group-hover:-translate-y-1" />
    </button>
  );
}
