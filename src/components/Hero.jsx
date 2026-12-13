'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Video, CheckCircle2, Briefcase, Maximize2, X, MapPin } from 'lucide-react';
import { AGA_DATA } from '@/data/academyData';
import { RevealOnScroll } from './RevealOnScroll';

export function Hero({ onNavigate }) {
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
    <section className="relative bg-navy-950 text-white min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden group/hero">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=80"
          alt="RMS World School Campus Backdrop"
          className="w-full h-full object-cover object-center opacity-25 transform scale-105 group-hover/hero:scale-110 transition-transform duration-[2000ms] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-900/70" />
        <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:28px_28px] opacity-15" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <RevealOnScroll variant="fade-up" delay={0}>
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-300 text-xs font-semibold backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-gold-400" />
                  {AGA_DATA.school.board} • Sulkha (Haryana)
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-800/90 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/40 text-xs font-bold transition-all shadow-sm"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Faculty Walk-In: 6th Dec</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={80}>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight font-heading leading-tight text-white">
                Nurturing Curiosity,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500">
                  Shaping Character
                </span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={160}>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-normal">
                Welcome to <strong className="text-white">RMS World School</strong>, located at <strong className="text-gold-300">11th Milestone, Rewari-Shahjahanpur Road, Sulkha (Haryana)</strong>. Our green smart campus integrates CBSE Norms &amp; Curriculum, NEP 2020 experiential learning, STREAM robotics innovation, and timeless Indian values.
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={240}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('admissions')}
                  className="px-7 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-bold rounded-xl shadow-lg hover:shadow-gold-500/30 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <span>Start 2027-28 Application</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="px-7 py-3.5 bg-navy-800/80 hover:bg-navy-800 text-white font-semibold rounded-xl border border-navy-600 hover:border-gold-400 transition-all duration-200 flex items-center justify-center gap-2 text-sm sm:text-base backdrop-blur-sm"
                >
                  <Video className="w-5 h-5 text-gold-400" />
                  <span>Explore Campus Facilities</span>
                </button>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-up" delay={300}>
              <div className="pt-3 flex items-center gap-5 text-xs text-slate-300 flex-wrap">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>100% CBSE Pass Record</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>15:1 Student-Teacher Ratio</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Air-Conditioned GPS Fleet</span>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Prominent Framed School Main Image + Compact Admissions Desk Card */}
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
                        Main Assembly Hall • Sulkha, Rewari
                      </span>

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 text-[11px] font-bold shadow opacity-90 group-hover/img:opacity-100 transition-opacity">
                        <Maximize2 className="w-3 h-3" />
                        <span>View</span>
                      </span>
                    </div>
                  </div>

                  {/* Compact Unified Admissions Desk Info Bar */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                          Admissions Desk 2027-28 • Nursery to Grade XII
                        </span>
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-navy-800 text-slate-300 border border-navy-700">
                        Phase 1 Active
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-navy-950/80 p-3 rounded-xl border border-navy-800 text-[11px] text-center">
                      <div className="px-1">
                        <span className="text-slate-400 block">Merit Test</span>
                        <span className="text-gold-300 font-bold">12 Dec 2026</span>
                      </div>
                      <div className="px-1 border-x border-navy-800">
                        <span className="text-slate-400 block">Visit Hours</span>
                        <span className="text-white font-bold">9 AM - 2 PM</span>
                      </div>
                      <div className="px-1">
                        <span className="text-slate-400 block">Helpline</span>
                        <span className="text-emerald-400 font-bold">9728035202</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onNavigate('admissions')}
                        className="py-2.5 px-4 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-xl text-xs transition-colors text-center shadow"
                      >
                        Calculate Fee &amp; Apply
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="py-2.5 px-4 bg-navy-800 hover:bg-navy-700 text-slate-200 font-semibold rounded-xl text-xs transition-colors border border-navy-700 text-center"
                      >
                        Book Campus Tour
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
                11th Milestone, Rewari-Shahjahanpur Road, Sulkha (Haryana) • Nursery to Grade XII (All Streams)
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
