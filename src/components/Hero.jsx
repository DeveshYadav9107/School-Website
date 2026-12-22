'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Video, CheckCircle2, Briefcase, Maximize2, X, MapPin, Sparkles } from 'lucide-react';
import { AGA_DATA } from '@/data/academyData';
import { RevealOnScroll } from './RevealOnScroll';

export function Hero({ onNavigate, onVisitCampus }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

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
    <section id="top" className="relative bg-navy-950 text-white min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden group/hero">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/rms-campus-collage.jpg"
          alt="RMS Group of Institutions Campus Life Backdrop"
          className="w-full h-full object-cover object-center opacity-20 transform scale-105 group-hover/hero:scale-110 transition-transform duration-[2000ms] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/75" />
        <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:28px_28px] opacity-15" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <RevealOnScroll variant="fade-up" delay={0}>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-300 text-xs font-semibold backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-gold-400" />
                  CBSE Affiliation No: {AGA_DATA.school.affiliationNo}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('careers')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-800/90 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/40 text-xs font-bold transition-all shadow-sm"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Faculty Walk-In Careers</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </RevealOnScroll>

            {/* Key USP Highlight Ribbon */}
            <RevealOnScroll variant="fade-up" delay={50}>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 shadow-lg border border-gold-300">
                <Sparkles className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-extrabold tracking-tight">
                  {AGA_DATA.school.uspHindi} <span className="font-semibold opacity-90">({AGA_DATA.school.uspEnglish})</span>
                </span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={100}>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight font-heading leading-tight text-white">
                We Prepare Students For Life,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500">
                  Not Just For Tests.
                </span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={160}>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-normal">
                <strong className="text-white">RMS Group of Institutions</strong> brings together CBSE excellence (Aff. No. 530672), integrated Career Line Coaching, and residential hostel care across <strong className="text-gold-300">Rewari (Sec. 4), Sulkha &amp; Dharuhera</strong> under the leadership of <strong className="text-white">Mr. Surender Singh</strong>.
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={240}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('visit')}
                  className="px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-bold rounded-xl shadow-lg hover:shadow-gold-500/30 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <MapPin className="w-5 h-5" />
                  <span>Visit School</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('media')}
                  className="px-7 py-3.5 bg-navy-800/80 hover:bg-navy-800 text-white font-semibold rounded-xl border border-navy-600 hover:border-gold-400 transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base backdrop-blur-sm"
                >
                  <Video className="w-5 h-5 text-gold-400" />
                  <span>Campus Videos &amp; Media</span>
                </button>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={300}>
              <div className="pt-3 flex items-center gap-5 text-xs text-slate-300 flex-wrap">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{AGA_DATA.school.transportHighlight}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Hostel Facility at Sulkha</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Nursery to XII (All Streams)</span>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Prominent Framed School Main Image + Visit School Summary Card */}
          <div className="lg:col-span-6">
            <RevealOnScroll variant="scale" delay={140}>
              <div className="relative max-w-xl mx-auto">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-gold-500 via-gold-400 to-navy-600 rounded-3xl blur-lg opacity-35" />

                <div className="relative bg-navy-900/95 border-2 border-gold-400/50 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl text-slate-200 card-glow">
                  {/* Framed Direct Campus Main Image Showcase */}
                  <div
                    onClick={() => setLightboxOpen(true)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setLightboxOpen(true);
                    }}
                    aria-label="View RMS World School Main Assembly Stage photo in full screen"
                    className="relative aspect-[16/9] w-full overflow-hidden bg-navy-950 cursor-pointer group/img border-b border-gold-400/30"
                  >
                    <img
                      src="/images/rms-campus-stage.jpg"
                      alt="RMS World School Welcome Stage & Assembly Hall at Sulkha, Rewari"
                      className="w-full h-full object-cover object-[50%_52%] group-hover/img:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent pointer-events-none" />

                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-950/85 border border-gold-400/50 text-gold-300 text-[11px] font-bold backdrop-blur-md shadow">
                        <MapPin className="w-3 h-3 text-gold-400" />
                        RMS World School • Sulkha, Rewari
                      </span>

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 text-[11px] font-bold shadow opacity-90 group-hover/img:opacity-100 transition-opacity">
                        <Maximize2 className="w-3 h-3" />
                        <span>View</span>
                      </span>
                    </div>
                  </div>

                  {/* Compact Admissions & Scholarship Desk Info Bar */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                          Admissions &amp; Scholarship Test 2027
                        </span>
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-navy-800 text-gold-300 border border-gold-500/30">
                        CBSE Aff. 530672
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-navy-950/80 p-3 rounded-xl border border-navy-800 text-[11px] text-center">
                      <div className="px-1">
                        <span className="text-slate-400 block">Scholarship Test</span>
                        <span className="text-gold-300 font-bold">10 Jan 2027</span>
                      </div>
                      <div className="px-1 border-x border-navy-800">
                        <span className="text-slate-400 block">Concession</span>
                        <span className="text-white font-bold">Up to 100%</span>
                      </div>
                      <div className="px-1">
                        <span className="text-slate-400 block">Helpline</span>
                        <a href="tel:+919728035202" className="text-emerald-400 font-bold hover:underline">
                          9728035202
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => (onVisitCampus ? onVisitCampus('world-school') : onNavigate('visit'))}
                        className="py-2.5 px-4 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-xl text-xs transition-colors text-center shadow flex items-center justify-center gap-1.5"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Visit School</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate && onNavigate('campuses')}
                        className="py-2.5 px-4 bg-navy-800 hover:bg-navy-700 text-slate-200 font-semibold rounded-xl text-xs transition-colors border border-navy-700 text-center"
                      >
                        Explore All 4 Campuses
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {/* Fullscreen Preview Lightbox for Main Campus Image */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close Full Screen Image"
            className="absolute top-5 right-5 text-slate-300 hover:text-white p-2 rounded-full bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center"
          >
            <div className="rounded-2xl overflow-hidden border-2 border-gold-500/60 shadow-2xl bg-navy-950">
              <img
                src="/images/rms-campus-stage.jpg"
                alt="RMS World School Main Assembly Stage & Welcome Backdrop"
                className="max-h-[75vh] w-auto object-contain mx-auto"
              />
            </div>
            <div className="mt-4 text-center text-white">
              <h3 className="text-lg font-bold font-heading text-gold-300">
                RMS World School — Main Assembly &amp; Welcome Stage
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                11th Milestone, Rewari-Shahjahanpur Road, Sulkha, Rewari • Nursery to XII (Hostel Available)
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
