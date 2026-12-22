'use client';

import React, { useState, useEffect } from 'react';
import { Emblem } from './Emblem';
import { Phone, Mail, Menu, X, MapPin, Clock } from 'lucide-react';
import { AGA_DATA } from '@/data/academyData';

export function Navbar({ activeSection = 'top', onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'campuses', label: 'Campuses' },
    { id: 'academics', label: 'Academics' },
    { id: 'media', label: 'Media' },
    { id: 'events', label: 'Events' },
    { id: 'careers', label: 'Careers', isFeatured: true },
    { id: 'disclosure', label: 'Disclosure' },
  ];

  const handleLinkClick = (id) => {
    if (onNavigate) onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* 1. TOP UTILITY STRIP (Pure Landing Mode — Zero Login Buttons) */}
      <header className="w-full bg-navy-950 text-slate-300 text-xs border-b border-navy-800/80 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3 flex-wrap justify-center md:justify-start">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold-500/20 text-gold-400 font-semibold border border-gold-500/30">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
              Admissions Open 2027-28 (Nursery to XII)
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="text-slate-300">
              CBSE Affiliation No: <strong className="text-white">{AGA_DATA.school.affiliationNo}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
            <a href="tel:+919728035202" className="hover:text-gold-400 transition-colors flex items-center gap-1 font-medium">
              <Phone className="w-3.5 h-3.5 text-gold-500" />
              <span>{AGA_DATA.school.phone}</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <a href="tel:+917988720175" className="hover:text-gold-400 transition-colors flex items-center gap-1 font-medium">
              <Phone className="w-3.5 h-3.5 text-gold-500" />
              <span>{AGA_DATA.school.phoneAlt}</span>
            </a>
            <span className="text-slate-600 hidden lg:inline">|</span>
            <a href={`mailto:${AGA_DATA.school.email}`} className="hover:text-gold-400 transition-colors hidden xl:flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-gold-500" />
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

      {/* 2. STICKY MAIN NAVBAR WITH GLASSMORPHISM & SCROLLSPY */}
      <nav
        className={`sticky top-0 z-40 text-white border-b transition-all duration-300 ${
          isScrolled
            ? 'bg-navy-900/92 backdrop-blur-md shadow-xl border-gold-500/30'
            : 'bg-navy-800 shadow-lg border-navy-700/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('top')}
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-gold-400 rounded-lg p-1 text-left flex-shrink-0"
            >
              <div className="w-12 h-12 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Emblem className="w-12 h-12" />
              </div>
              <div className="flex flex-col">
                <span className="text-base sm:text-xl font-extrabold tracking-tight text-white font-heading leading-tight group-hover:text-gold-400 transition-colors">
                  {AGA_DATA.school.groupName}
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium text-gold-400 tracking-wide">
                  {AGA_DATA.school.tagline}
                </span>
              </div>
            </button>

            <div className="hidden xl:flex items-center space-x-1 2xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative px-2.5 py-2 text-xs 2xl:text-sm font-medium transition-colors whitespace-nowrap hover:text-gold-400 flex items-center gap-1.5 ${
                      isActive ? 'text-gold-400 font-semibold' : 'text-slate-200'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.isFeatured && (
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                    )}
                    {isActive && (
                      <span className="absolute bottom-0.5 inset-x-2.5 h-0.5 bg-gold-500 rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => handleLinkClick('visit')}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-bold rounded-lg shadow-md hover:shadow-gold-500/20 transition-all duration-200 transform hover:-translate-y-0.5 text-xs xl:text-sm whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" />
                <span>Visit School</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Toggle Navigation Menu"
                className="xl:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-gold-400"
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
                  className="p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col space-y-1.5">
                <button
                  type="button"
                  onClick={() => handleLinkClick('top')}
                  className={`text-left py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors ${
                    activeSection === 'top'
                      ? 'bg-navy-800 text-gold-400'
                      : 'text-slate-200 hover:bg-navy-800 hover:text-gold-400'
                  }`}
                >
                  Home
                </button>
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`text-left py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors flex items-center justify-between ${
                      activeSection === link.id
                        ? 'bg-navy-800 text-gold-400'
                        : 'text-slate-200 hover:bg-navy-800 hover:text-gold-400'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.isFeatured && (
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
