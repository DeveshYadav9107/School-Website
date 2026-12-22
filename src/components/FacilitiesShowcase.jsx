'use client';

import React from 'react';
import { GraduationCap, Home, Bus, Award } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { AGA_DATA } from '@/data/academyData';

export function FacilitiesShowcase({ onNavigate, onVisitCampus }) {
  const facilities = [
    {
      title: 'School + Coaching (Single Fee)',
      desc: `"${AGA_DATA.school.uspHindi}" — Integrated CBSE board studies alongside RMS Career Line competitive & foundation prep.`,
      icon: <GraduationCap className="w-6 h-6 text-gold-400 group-hover:text-navy-900" />,
      action: () => onNavigate && onNavigate('academics'),
    },
    {
      title: 'Hostel Facility Available',
      desc: 'Structured, supervised residential accommodation at RMS World School, 11th Milestone, Rewari-Shahjahanpur Road, Sulkha.',
      icon: <Home className="w-6 h-6 text-gold-400 group-hover:text-navy-900" />,
      action: () => onVisitCampus && onVisitCampus('world-school'),
    },
    {
      title: 'GPS Bus on All Routes',
      desc: 'GPS Bus Facility Available on All Routes connecting Rewari, Sector 4, Sulkha, Dharuhera, Bawal & nearby villages.',
      icon: <Bus className="w-6 h-6 text-gold-400 group-hover:text-navy-900" />,
      action: () => onNavigate && onNavigate('visit'),
    },
    {
      title: 'Talent Hunt & Stage Excellence',
      desc: 'Regular Declamation Contests, Singing, Dancing, Acting, Music, Painting & Cultural events building holistic confidence.',
      icon: <Award className="w-6 h-6 text-gold-400 group-hover:text-navy-900" />,
      action: () => onNavigate && onNavigate('media'),
    },
  ];

  return (
    <div className="mb-16">
      <RevealOnScroll variant="fade-up">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
            Student-First Campus Ecosystem
          </span>
          <h2 className="text-3xl font-extrabold text-navy-800 font-heading mt-3">
            Why Parents Trust RMS Group of Institutions
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Designed around academic strength, safety, residential care, and co-curricular confidence.
          </p>
        </div>
      </RevealOnScroll>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {facilities.map((f, idx) => (
          <RevealOnScroll key={idx} delay={idx * 80} variant="fade-up" className="h-full">
            <div
              onClick={f.action}
              className="h-full p-6 bg-slate-50 hover:bg-navy-900 hover:text-white rounded-2xl border border-slate-200 card-glow group cursor-pointer"
            >
              <div className="w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold-500 transition-colors">
                {f.icon}
              </div>
              <h3 className="text-base font-bold text-navy-800 group-hover:text-white font-heading">{f.title}</h3>
              <p className="text-xs text-slate-600 group-hover:text-slate-300 mt-2 leading-relaxed">
                {f.desc}
              </p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
