'use client';

import React from 'react';
import { AGA_DATA } from '@/data/academyData';
import { RevealOnScroll } from './RevealOnScroll';
import { MapPin, ArrowRight, CheckCircle2, Bus, Home, Award, BookOpen } from 'lucide-react';

export function CampusBranches({ onApplyToCampus }) {
  const campusIcons = {
    'little-blossom': <BookOpen className="w-6 h-6 text-gold-400" />,
    'public-school': <Award className="w-6 h-6 text-gold-400" />,
    'world-school': <Home className="w-6 h-6 text-gold-400" />,
    'career-line': <CheckCircle2 className="w-6 h-6 text-gold-400" />,
  };

  return (
    <section id="campuses-section" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <RevealOnScroll variant="fade-up">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-700 bg-gold-50 px-3.5 py-1 rounded-full border border-gold-300">
                Admissions Open: Nursery to XII
              </span>
              <span className="text-xs font-bold text-white bg-navy-800 px-3.5 py-1 rounded-full border border-gold-400/50">
                {AGA_DATA.school.uspHindi} • {AGA_DATA.school.uspEnglish}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-800 font-heading">
              Our Campuses &amp; Branches
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Choose the campus closest to your family across Rewari, Dharuhera &amp; Sulkha. Click <strong>Apply to This Campus</strong> to pre-select your branch directly in the admission form.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AGA_DATA.campuses.map((campus, idx) => {
            const isHostel = campus.id === 'world-school';
            const isAffiliated = campus.id === 'public-school';

            return (
              <RevealOnScroll key={campus.id} delay={idx * 80} variant="fade-up" className="h-full">
                <div
                  className={`h-full rounded-2xl p-6 border flex flex-col justify-between card-glow group ${
                    isHostel
                      ? 'bg-navy-950 text-white border-gold-400/70 shadow-xl'
                      : 'bg-slate-50 hover:bg-white text-slate-800 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center border border-gold-500/30 group-hover:scale-105 transition-transform">
                        {campusIcons[campus.id]}
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold text-right leading-tight ${
                          isHostel
                            ? 'bg-gold-500 text-navy-950 shadow'
                            : isAffiliated
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : 'bg-gold-50 text-gold-800 border border-gold-200'
                        }`}
                      >
                        {campus.highlightBadge}
                      </span>
                    </div>

                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider block ${
                        isHostel ? 'text-gold-400' : 'text-gold-600'
                      }`}
                    >
                      {campus.wingType}
                    </span>

                    <h3
                      className={`text-lg font-extrabold font-heading mt-1 ${
                        isHostel ? 'text-white' : 'text-navy-800'
                      }`}
                    >
                      {campus.name}
                    </h3>

                    <div
                      className={`flex items-start gap-1.5 text-xs font-semibold mt-2 ${
                        isHostel ? 'text-gold-300' : 'text-navy-700'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-gold-500" />
                      <span>{campus.location}</span>
                    </div>

                    <p
                      className={`text-xs mt-3 leading-relaxed ${
                        isHostel ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {campus.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-[11px]">
                      {campus.highlights.map((item, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-1.5 font-medium ${
                            isHostel ? 'text-slate-200' : 'text-slate-700'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0 mt-1.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-6 pt-4 border-t ${
                      isHostel ? 'border-navy-800' : 'border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onApplyToCampus && onApplyToCampus(campus.selectValue)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm ${
                        isHostel
                          ? 'bg-gold-500 hover:bg-gold-600 text-navy-950'
                          : 'bg-navy-800 hover:bg-gold-500 text-white hover:text-navy-950'
                      }`}
                    >
                      <span>Apply to This Campus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Transport & Helpline Bar */}
        <RevealOnScroll variant="fade-up" delay={140}>
          <div className="bg-navy-900 text-white rounded-2xl p-4 sm:p-5 border border-gold-500/40 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center md:text-left">
              <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-400/50 flex items-center justify-center flex-shrink-0">
                <Bus className="w-5 h-5 text-gold-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{AGA_DATA.school.transportHighlight}</p>
                <p className="text-xs text-slate-300">
                  Safe &amp; punctual pickup across Rewari, Dharuhera, Sulkha, Bawal, Shahjahanpur &amp; nearby villages.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
              <a
                href="tel:+919728035202"
                className="px-3.5 py-2 rounded-lg bg-gold-500 hover:bg-gold-600 text-navy-950 transition-colors"
              >
                Call: +91 9728035202
              </a>
              <a
                href="tel:+917988720175"
                className="px-3.5 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-gold-300 border border-gold-400/40 transition-colors"
              >
                Call: +91 7988720175
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
