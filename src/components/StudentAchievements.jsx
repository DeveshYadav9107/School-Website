'use client';

import React, { useState, useEffect } from 'react';
import { AGA_DATA } from '@/data/academyData';
import { RevealOnScroll } from './RevealOnScroll';
import { Award, Maximize2, X, ArrowRight, Quote, CheckCircle2, MapPin } from 'lucide-react';

export function StudentAchievements({ onNavigate, onVisitCampus }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const spotlight = AGA_DATA.achievements[0];

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    if (lightboxOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightboxOpen]);

  return (
    <div className="mb-16">
      <RevealOnScroll variant="fade-up">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-700 bg-gold-50 px-3.5 py-1 rounded-full border border-gold-200">
            Student Pride &amp; Excellence
          </span>
          <h2 className="text-3xl font-extrabold text-navy-800 font-heading mt-3">
            Student Achievement Spotlight
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Celebrating young RMS achievers shining in academics, oratory, and district-level competitions.
          </p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll variant="fade-up" delay={90}>
        <div className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200 card-glow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Framed Portrait Poster Card with object-contain so text/edges never crop */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setLightboxOpen(true);
                }}
                aria-label="Enlarge Mudit Bal Bhawan achievement poster"
                className="relative w-full max-w-[340px] aspect-[4/5] rounded-2xl overflow-hidden bg-navy-950 p-2 border-2 border-gold-400/60 shadow-xl cursor-pointer group"
              >
                <img
                  src={spotlight.image}
                  alt={`${spotlight.studentName} — ${spotlight.achievement}`}
                  className="w-full h-full object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 text-[11px] font-bold shadow">
                  <Maximize2 className="w-3 h-3" />
                  <span>Zoom Poster</span>
                </span>
              </div>
            </div>

            {/* Achievement Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500 text-navy-950 text-xs font-extrabold">
                  <Award className="w-4 h-4" />
                  {spotlight.badge}
                </span>
                <span className="px-3 py-1 rounded-full bg-navy-800 text-gold-300 text-xs font-semibold">
                  CBSE Affiliation No. {AGA_DATA.school.affiliationNo}
                </span>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gold-600 block">
                  Student Name: {spotlight.studentName}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading mt-1 leading-tight">
                  {spotlight.achievement}
                </h3>
                <p className="text-sm font-semibold text-navy-700 mt-1.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Campus: {spotlight.campus}</span>
                </p>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {spotlight.description}
              </p>

              {/* Featured Real Parent Endorsement Quote */}
              <div className="bg-white rounded-2xl p-5 border border-gold-200 shadow-sm relative">
                <Quote className="w-6 h-6 text-gold-400 mb-2" />
                <p className="text-sm sm:text-base text-navy-900 font-medium italic leading-relaxed">
                  &ldquo;{spotlight.quote}&rdquo;
                </p>
                <p className="text-xs font-bold text-gold-700 mt-2">
                  — Proud Parent of Mudit (RMS Public School, Hari Nagar, Dharuhera)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('media')}
                  className="px-5 py-2.5 bg-navy-800 hover:bg-gold-500 text-white hover:text-navy-950 font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <span>Explore Campus Media</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onVisitCampus && onVisitCampus('public-school')}
                  className="px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Visit School (Dharuhera)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close Full Screen Poster"
            className="absolute top-5 right-5 text-slate-300 hover:text-white p-2 rounded-full bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div onClick={(e) => e.stopPropagation()} className="max-w-2xl w-full flex flex-col items-center">
            <div className="rounded-2xl overflow-hidden border-2 border-gold-500/60 shadow-2xl bg-navy-950 p-2">
              <img
                src={spotlight.image}
                alt={spotlight.achievement}
                className="max-h-[78vh] w-auto object-contain mx-auto rounded-xl"
              />
            </div>
            <div className="mt-4 text-center text-white">
              <h3 className="text-lg font-bold font-heading text-gold-300">
                {spotlight.studentName} — {spotlight.achievement}
              </h3>
              <p className="text-xs text-slate-300 mt-1">{spotlight.campus}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
