'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Emblem } from './Emblem';
import { Phone, Mail, Menu, X, MapPin, Clock } from 'lucide-react';
import { AGA_DATA } from '@/data/academyData';

export function Navbar({ activeSection = 'top', onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [surfaceTheme, setSurfaceTheme] = useState('dark');
  const navRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const evaluateNavAppearance = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      const navEl = navRef.current;
      if (!navEl) return;

      const navRect = navEl.getBoundingClientRect();
      // Sample just behind the center of the sticky navbar
      const probeY = navRect.top + navRect.height * 0.5;
      const surfaceNodes = document.querySelectorAll('[data-nav-surface]');

      let detected = 'dark';

      // When navbar is above the main flow (y=0 over top header/hero transition), keep dark chrome
      if (scrollY <= 36) {
        detected = 'dark';
      } else {
        for (let i = 0; i < surfaceNodes.length; i += 1) {
          const rect = surfaceNodes[i].getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom >= probeY) {
            detected = surfaceNodes[i].getAttribute('data-nav-surface') || 'light';
            break;
          }
        }
      }

      setSurfaceTheme(detected);
    };

    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        evaluateNavAppearance();
      });
    };

    evaluateNavAppearance();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'campuses', label: 'Campuses' },
    { id: 'academics', label: 'Academics' },
    { id: 'media', label: 'Media' },
    { id: 'events', label: 'Events' },
    { id: 'careers', label: 'Careers' },
    { id: 'disclosure', label: 'Disclosure' },
  ];

  const handleLinkClick = (id) => {
    if (onNavigate) onNavigate(id);
    setMobileMenuOpen(false);
  };

  const isLightSurface = isScrolled && surfaceTheme === 'light';

  // Adaptive frosted glass shell colors + guaranteed contrast typography
  const navShellClasses = isLightSurface
    ? 'bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-navy-900/10 text-navy-900 shadow-[0_8px_30px_-8px_rgba(11,37,69,0.14)]'
    : isScrolled
    ? 'bg-navy-950/80 backdrop-blur-xl backdrop-saturate-150 border-gold-400/25 text-white shadow-xl'
    : 'bg-navy-800 border-navy-700/60 text-white shadow-lg';

  const brandTitleClass = isLightSurface
    ? 'text-navy-900 group-hover:text-navy-700'
    : 'text-white group-hover:text-gold-300';

  const brandTaglineClass = isLightSurface ? 'text-gold-700' : 'text-gold-300';

  const visitButtonClass = isLightSurface
    ? 'bg-navy-800 hover:bg-navy-900 text-gold-300 border border-gold-500/40 shadow-sm'
    : 'bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 border border-gold-300/60 shadow-md';

  const mobileMenuBtnClass = isLightSurface
    ? 'text-navy-900 hover:bg-navy-900/10'
    : 'text-slate-200 hover:text-white hover:bg-navy-700';

  return (
    <>
      {/* 1. TOP UTILITY STRIP */}
      <header className="w-full bg-navy-950 text-slate-300 text-xs border-b border-navy-800/80 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-300 font-semibold border border-gold-500/30">
              Admissions Open 2027-28 (Nursery to XII)
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="text-slate-300">
              CBSE Affiliation No: <strong className="text-white">{AGA_DATA.school.affiliationNo}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
            <a href="tel:+919728035202" className="hover:text-gold-300 transition-colors flex items-center gap-1 font-medium">
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{AGA_DATA.school.phone}</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <a href="tel:+917988720175" className="hover:text-gold-300 transition-colors flex items-center gap-1 font-medium">
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{AGA_DATA.school.phoneAlt}</span>
            </a>
            <span className="text-slate-600 hidden lg:inline">|</span>
            <a href={`mailto:${AGA_DATA.school.email}`} className="hover:text-gold-300 transition-colors hidden xl:flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-gold-400" />
              <span>{AGA_DATA.school.email}</span>
            </a>
            <span className="text-slate-600 hidden lg:inline">|</span>
            <button
              type="button"
              onClick={() => handleLinkClick('visit')}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-navy-800 hover:bg-gold-500 text-gold-300 hover:text-navy-950 font-semibold border border-gold-500/30 transition-colors text-[11px]"
            >
              <Clock className="w-3 h-3" />
              <span>Mon–Sat: 8:30 AM – 2:30 PM</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. STICKY ADAPTIVE GLASSMORPHISM NAVBAR */}
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,color,box-shadow] duration-200 ease-out ${navShellClasses}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-3">
            <button
              type="button"
              aria-label="RMS Group of Institutions Home"
              onClick={() => handleLinkClick('top')}
              className="flex items-center gap-3 group rounded-lg p-1 text-left flex-shrink-0"
            >
              <div className="w-12 h-12 flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                <Emblem className="w-12 h-12" />
              </div>
              <div className="flex flex-col">
                <span className={`text-base sm:text-xl font-extrabold tracking-tight font-heading leading-tight transition-colors duration-200 ${brandTitleClass}`}>
                  {AGA_DATA.school.groupName}
                </span>
                <span className={`text-[10px] sm:text-[11px] font-semibold tracking-normal transition-colors duration-200 ${brandTaglineClass}`}>
                  {AGA_DATA.school.tagline}
                </span>
              </div>
            </button>

            <div className="hidden xl:flex items-center gap-1 2xl:gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                const linkStateClass = isLightSurface
                  ? isActive
                    ? 'text-navy-900 bg-navy-900/10'
                    : 'text-slate-700 hover:text-navy-900 hover:bg-navy-900/5'
                  : isActive
                  ? 'text-gold-300 bg-white/10'
                  : 'text-slate-200 hover:text-gold-300 hover:bg-white/10';

                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-[color,background-color] duration-200 ${linkStateClass}`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className={`absolute bottom-1 inset-x-3 h-0.5 rounded-full ${
                          isLightSurface ? 'bg-gold-600' : 'bg-gold-400'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => handleLinkClick('visit')}
                className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 font-bold rounded-lg transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5 text-xs xl:text-sm whitespace-nowrap ${visitButtonClass}`}
              >
                <MapPin className="w-4 h-4" />
                <span>Visit School</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Toggle Navigation Menu"
                className={`xl:hidden p-2 rounded-lg transition-colors duration-200 ${mobileMenuBtnClass}`}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-navy-950/70 backdrop-blur-sm animate-fade-in">
          <aside className="w-80 max-w-[85vw] bg-navy-900 text-white shadow-2xl h-full flex flex-col justify-between border-l border-navy-700/80 p-6 animate-slide-left">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-navy-800">
                <div className="flex items-center gap-2.5">
                  <Emblem className="w-9 h-9" />
                  <div>
                    <span className="font-bold text-sm font-heading block leading-tight">
                      {AGA_DATA.school.groupName}
                    </span>
                    <span className="text-[10px] text-gold-400">CBSE Aff. No. {AGA_DATA.school.affiliationNo}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close Menu"
                  className="p-2 text-slate-400 hover:text-white rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleLinkClick('top')}
                  className={`text-left py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === 'top'
                      ? 'bg-navy-800 text-gold-300'
                      : 'text-slate-200 hover:bg-navy-800 hover:text-gold-300'
                  }`}
                >
                  Home
                </button>
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`text-left py-2.5 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                      activeSection === link.id
                        ? 'bg-navy-800 text-gold-300'
                        : 'text-slate-200 hover:bg-navy-800 hover:text-gold-300'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.id === 'careers' && (
                      <span className="px-2 py-0.5 text-[10px] rounded-full bg-gold-500 text-navy-950 font-bold">
                        Walk-In
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-navy-800 space-y-3">
              <button
                type="button"
                onClick={() => handleLinkClick('visit')}
                className="w-full py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-lg text-sm shadow flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                <span>Visit School Campuses</span>
              </button>
              <div className="text-[11px] text-center text-slate-400 space-y-1">
                <p>Mon–Sat, 8:30 AM – 2:30 PM</p>
                <div className="space-x-2">
                  <a href="tel:+919728035202" className="hover:text-gold-400 font-semibold">{AGA_DATA.school.phone}</a>
                  <span>|</span>
                  <a href="tel:+917988720175" className="hover:text-gold-400 font-semibold">{AGA_DATA.school.phoneAlt}</a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
