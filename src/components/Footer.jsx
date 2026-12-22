'use client';

import React from 'react';
import { Emblem } from './Emblem';
import { AGA_DATA } from '@/data/academyData';
import { ExternalLink, MapPin, Phone, Bus, Clock, MessageCircle } from 'lucide-react';

export function Footer({ onNavigate, onVisitCampus }) {
  return (
    <footer className="bg-navy-950 text-white border-t border-navy-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Emblem className="w-11 h-11" />
              <div>
                <span className="font-bold text-base font-heading block leading-tight">{AGA_DATA.school.groupName}</span>
                <p className="text-[11px] text-gold-400">CBSE Affiliation No: {AGA_DATA.school.affiliationNo}</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 font-semibold italic">
              &ldquo;{AGA_DATA.school.tagline}&rdquo;
            </p>
            <p className="text-xs text-gold-300 font-bold">
              {AGA_DATA.school.uspHindi}
            </p>
            <div className="text-xs text-slate-300 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
              <span>Rewari (Sec. 4) • Sulkha • Hari Nagar, Dharuhera</span>
            </div>
            <div className="text-[11px] text-emerald-400 flex items-center gap-1.5 font-semibold">
              <Bus className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{AGA_DATA.school.transportHighlight}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gold-400 font-heading uppercase tracking-wider">Quick Sections</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button type="button" onClick={() => onNavigate('top')} className="hover:text-gold-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-gold-400 transition-colors">
                  Leadership (Mr. Surender Singh)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('campuses')} className="hover:text-gold-400 transition-colors">
                  Our 4 Campuses &amp; Fee Guide
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('academics')} className="hover:text-gold-400 transition-colors">
                  Academics (School + Coaching)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('media')} className="hover:text-gold-400 transition-colors">
                  Campus Videos &amp; Photo Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="hover:text-gold-400 transition-colors font-semibold text-gold-300"
                >
                  Careers &amp; Walk-In Interview
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gold-400 font-heading uppercase tracking-wider">Compliance &amp; 2027 Events</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('disclosure')}
                  className="hover:text-gold-400 transition-colors flex items-center gap-1 font-semibold text-gold-300"
                >
                  <span>Mandatory Public Disclosure (530672)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('events')} className="hover:text-gold-400 transition-colors">
                  Scholarship Test — 10 Jan 2027
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('events')} className="hover:text-gold-400 transition-colors">
                  Talent Hunt Program — 03 Jan 2027
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onVisitCampus && onVisitCampus('world-school')}
                  className="hover:text-gold-400 transition-colors"
                >
                  Hostel Facility — RMS World School (Sulkha)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('visit')}
                  className="hover:text-gold-400 transition-colors"
                >
                  Visit Our Campuses &amp; Directions
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gold-400 font-heading uppercase tracking-wider">Visit School Desk</h3>
            <div className="p-3 rounded-xl bg-navy-900 border border-navy-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-gold-300 font-bold">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>{AGA_DATA.school.visitingHours}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Visit any branch office directly for Nursery–XII admission counseling &amp; walk-in faculty interviews.
              </p>
              <div className="pt-1 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('visit')}
                  className="w-full py-2 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Visit School &amp; Get Directions</span>
                </button>
                <a
                  href={`https://wa.me/919728035202?text=${encodeURIComponent(
                    'Namaste! I would like to enquire about visiting RMS School.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>
            <div className="pt-1 space-y-1 text-[11px] text-slate-300">
              <a href="tel:+919728035202" className="flex items-center gap-1.5 hover:text-gold-400">
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>Helpline 1: <strong className="text-white">{AGA_DATA.school.phone}</strong></span>
              </a>
              <a href="tel:+917988720175" className="flex items-center gap-1.5 hover:text-gold-400">
                <Phone className="w-3.5 h-3.5 text-gold-400" />
                <span>Helpline 2: <strong className="text-white">{AGA_DATA.school.phoneAlt}</strong></span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-navy-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 RMS Group of Institutions (Rewari • Sulkha • Dharuhera). CBSE Affiliation No. {AGA_DATA.school.affiliationNo}.</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => onNavigate('disclosure')} className="hover:text-slate-400">
              CBSE Norms Compliant
            </button>
            <span>•</span>
            <button type="button" onClick={() => onNavigate('visit')} className="hover:text-slate-400">
              Visit Our Campuses
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
