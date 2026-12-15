'use client';

import React, { useState } from 'react';
import { Emblem } from './Emblem';
import { AGA_DATA } from '@/data/academyData';
import { useToast } from '@/context/ToastContext';
import { ExternalLink, MapPin, Phone, Bus } from 'lucide-react';

export function Footer({ onNavigate, onOpenErpModal }) {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setEmail('');
    showToast('Thank you for subscribing to RMS Group Circulars & Scholarship alerts!', 'success');
  };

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
            <h3 className="text-sm font-bold text-gold-400 font-heading uppercase tracking-wider">Quick Navigation</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-gold-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-gold-400 transition-colors">
                  Leadership &amp; About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('academics')} className="hover:text-gold-400 transition-colors">
                  Curriculum (School + Coaching)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('admissions')} className="hover:text-gold-400 transition-colors">
                  Admissions 2027-28 (Nursery–XII)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('gallery')} className="hover:text-gold-400 transition-colors">
                  Events &amp; Achievements Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="hover:text-gold-400 transition-colors font-semibold text-gold-300"
                >
                  Careers &amp; Faculty Recruitment
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-gold-400 transition-colors">
                  Contact &amp; Campus Visit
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
                <button type="button" onClick={onOpenErpModal} className="text-left hover:text-gold-400 transition-colors">
                  Parent ERP Portal Login
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('admissions')} className="hover:text-gold-400 transition-colors">
                  Scholarship Test — 10 Jan 2027
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('admissions')} className="hover:text-gold-400 transition-colors">
                  Talent Hunt Program — 03 Jan 2027
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-gold-400 transition-colors">
                  Hostel &amp; GPS Transport Desk
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gold-400 font-heading uppercase tracking-wider">Updates &amp; Helplines</h3>
            <p className="text-xs text-slate-400">Subscribe for scholarship dates, circulars &amp; admission updates.</p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter parent email address"
                className="w-full px-3 py-2 bg-navy-900 border border-navy-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-gold-400"
              />
              <button
                type="submit"
                className="w-full py-2 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-lg text-xs transition-colors"
              >
                Subscribe to Circulars
              </button>
            </form>
            <div className="pt-2 space-y-1 text-[11px] text-slate-300">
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
            <button type="button" onClick={() => onNavigate('contact')} className="hover:text-slate-400">
              Admissions Office
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
