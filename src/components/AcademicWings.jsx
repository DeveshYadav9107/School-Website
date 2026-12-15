'use client';

import React from 'react';
import { Sparkles, BookOpen, Compass, FlaskConical, ChevronRight } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { AGA_DATA } from '@/data/academyData';

export function AcademicWings({ onNavigate }) {
  const wings = [
    {
      age: 'Foundational Stage',
      title: 'RMS Little Blossom',
      subtitle: 'Nursery, LKG, UKG & Primary',
      icon: <Sparkles className="w-6 h-6 text-gold-400" />,
      desc: 'Joyful activity-based literacy, phonics immersion, creative arts, and stage confidence with Mother Teachers.',
      points: [
        'Mother Teacher care (LKG to 2nd)',
        'Talent Hunt cultural grooming',
        'Sector 4, Rewari Wing',
      ],
      cta: 'Curriculum Details',
      target: 'academics',
    },
    {
      age: 'Grades I to V',
      title: 'Preparatory Wing',
      subtitle: 'Strong Conceptual Base',
      icon: <BookOpen className="w-6 h-6 text-gold-400" />,
      desc: 'Structured English & Hindi fluency, foundational Mathematics, Environmental Science, and co-curricular clubs.',
      points: [
        'NEP 2020 activity-led learning',
        'Declamation & communication prep',
        'GPS Bus available on all routes',
      ],
      cta: 'Curriculum Details',
      target: 'academics',
    },
    {
      age: 'Grades VI to VIII',
      title: 'Middle School Wing',
      subtitle: 'CBSE + Career Foundation',
      icon: <Compass className="w-6 h-6 text-gold-400" />,
      desc: 'Analytical rigour paired with early Career Line foundation concepts for Science, Math, and competitive reasoning.',
      points: [
        'Single fee integrated coaching',
        'Regular diagnostic test series',
        'District academic & stage honours',
      ],
      cta: 'Curriculum Details',
      target: 'academics',
    },
    {
      age: 'Grades IX to XII',
      title: 'Senior Secondary',
      subtitle: 'Science, Commerce & Arts',
      icon: <FlaskConical className="w-6 h-6 text-gold-400" />,
      desc: 'Comprehensive CBSE curriculum (Aff. No. 530672) integrated seamlessly with RMS Career Line competitive coaching.',
      points: [
        `"${AGA_DATA.school.uspHindi}"`,
        'Hostel facility at Sulkha campus',
        'Up to 100% Merit Scholarship',
      ],
      cta: 'Subject Combinations',
      target: 'academics',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll variant="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600 bg-gold-50 px-3 py-1 rounded-full border border-gold-200">
              CBSE Affiliation No. {AGA_DATA.school.affiliationNo} • NEP 2020
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-800 font-heading mt-3">
              Comprehensive Academic Wings
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              {AGA_DATA.school.tagline} — Progressive education from Nursery to Class XII with integrated coaching.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wings.map((w, idx) => (
            <RevealOnScroll key={idx} delay={idx * 90} variant="fade-up" className="h-full">
              <div className="h-full bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200 card-glow flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {w.icon}
                  </div>
                  <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">{w.age}</span>
                  <h3 className="text-lg font-bold text-navy-800 font-heading mt-1">{w.title}</h3>
                  <p className="text-xs font-semibold text-slate-500 mb-3">{w.subtitle}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{w.desc}</p>
                  <ul className="text-xs text-slate-600 space-y-1.5 mb-6">
                    {w.points.map((p, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(w.target)}
                  className="text-xs font-bold text-navy-800 group-hover:text-gold-600 flex items-center gap-1"
                >
                  <span>{w.cta}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
