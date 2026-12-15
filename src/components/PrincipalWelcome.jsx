'use client';

import React, { useState, useEffect } from 'react';
import { AGA_DATA } from '@/data/academyData';
import { ArrowRight, Award, Maximize2, X, Calendar } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

export function PrincipalWelcome({ onNavigate }) {
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    if (lightboxImage) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightboxImage]);

  return (
    <section className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll variant="fade-up">
          <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-200 shadow-sm card-glow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col items-center text-center">
                <div
                  onClick={() =>
                    setLightboxImage({
                      src: '/images/rms-head-gadkari.jpg',
                      title: 'Mr. Surender Singh — Principal / Director, RMS Group of Schools',
                      subtitle: 'Honoured at Bharat Shiksha Ratan Samman by Sh. Nitin Gadkari',
                    })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setLightboxImage({
                        src: '/images/rms-head-gadkari.jpg',
                        title: 'Mr. Surender Singh — Principal / Director, RMS Group of Schools',
                        subtitle: 'Honoured at Bharat Shiksha Ratan Samman by Sh. Nitin Gadkari',
                      });
                    }
                  }}
                  aria-label="View Mr. Surender Singh leadership photo in full screen"
                  className="relative w-full max-w-[330px] aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white ring-4 ring-gold-400/40 bg-navy-950 cursor-pointer group"
                >
                  <img
                    src="/images/rms-head-gadkari.jpg"
                    alt="Mr. Surender Singh, Principal / Director of RMS Group of Schools receiving Bharat Shiksha Ratan Samman from Sh. Nitin Gadkari"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-950/95 via-navy-950/75 to-transparent px-3.5 py-2.5 text-white flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-300">
                      Principal / Director
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 text-[10px] font-bold shadow">
                      <Maximize2 className="w-2.5 h-2.5" />
                      View
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 max-w-sm">
                  <h3 className="text-xl font-bold text-navy-800 font-heading">Mr. Surender Singh</h3>
                  <p className="text-xs text-slate-700 font-semibold">
                    Principal / Director, RMS Group of Schools
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-50 border border-gold-300 text-navy-900 text-[11px] font-semibold">
                    <Award className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                    <span>Bharat Shiksha Ratan Samman with Sh. Nitin Gadkari</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-navy-50 text-navy-800 text-xs font-bold uppercase tracking-wider">
                  Principal &amp; Director&apos;s Message
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading leading-tight">
                  &ldquo;{AGA_DATA.school.tagline}&rdquo;
                </h2>

                <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-3 font-normal">
                  <p>
                    At <strong className="text-navy-800">RMS Group of Institutions</strong>, our mission extends far beyond examination scores. We nurture curious minds, resilient character, and confident communicators—uniting strong CBSE academics with co-curricular vibrancy across all stages from Nursery to Class XII.
                  </p>
                  <p>
                    Through our signature promise — <strong className="text-navy-800">&ldquo;{AGA_DATA.school.uspHindi}&rdquo;</strong> — students across Rewari, Dharuhera (CBSE Aff. No. 530672), and Sulkha receive integrated school + coaching mentorship, personal attention, and safe GPS transport without added financial burden on parents.
                  </p>
                </div>

                {/* Leadership Scholarship Highlight Card using /images/scholarship-test-2027.jpg */}
                <div
                  onClick={() =>
                    setLightboxImage({
                      src: '/images/scholarship-test-2027.jpg',
                      title: 'Admission-cum-Scholarship Test 2027 (Under Leadership of Mr. Surender Singh)',
                      subtitle: 'Sunday, 10 January 2027 • Up to 100% Fee Concession • RMS World School, Sulkha',
                    })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setLightboxImage({
                        src: '/images/scholarship-test-2027.jpg',
                        title: 'Admission-cum-Scholarship Test 2027 (Under Leadership of Mr. Surender Singh)',
                        subtitle: 'Sunday, 10 January 2027 • Up to 100% Fee Concession • RMS World School, Sulkha',
                      });
                    }
                  }}
                  className="p-3.5 rounded-2xl bg-navy-950 text-white border border-gold-400/50 flex flex-col sm:flex-row items-center gap-4 cursor-pointer hover:border-gold-400 transition-all shadow-md"
                >
                  <div className="w-24 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-white p-1">
                    <img
                      src="/images/scholarship-test-2027.jpg"
                      alt="RMS World School Admission-cum-Scholarship Test 2027"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 text-center sm:text-left space-y-1">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-gold-500 text-navy-950 text-[10px] font-extrabold uppercase">
                      <Calendar className="w-3 h-3" />
                      10 January 2027 • Sunday
                    </span>
                    <h4 className="text-sm font-bold text-white font-heading">
                      Admission-cum-Scholarship Test — Up to 100% Fee Concession
                    </h4>
                    <p className="text-[11px] text-slate-300">
                      Held under the leadership of Mr. Surender Singh • Click poster to view full details
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-100 flex-wrap gap-4">
                  <div>
                    <div className="font-serif text-3xl text-navy-800 italic font-bold tracking-wide">
                      Surender Singh
                    </div>
                    <span className="text-xs text-slate-700 font-medium">
                      Principal / Director, RMS Group of Schools
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="text-xs font-bold text-gold-600 hover:text-gold-700 flex items-center gap-1 group"
                  >
                    <span>Explore Our Vision &amp; Leadership</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close Full Screen Image"
            className="absolute top-5 right-5 text-slate-300 hover:text-white p-2 rounded-full bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full flex flex-col items-center"
          >
            <div className="rounded-2xl overflow-hidden border-2 border-gold-500/60 shadow-2xl bg-navy-950 p-2">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[76vh] w-auto object-contain mx-auto rounded-xl"
              />
            </div>
            <div className="mt-4 text-center text-white">
              <h3 className="text-lg font-bold font-heading text-gold-300">
                {lightboxImage.title}
              </h3>
              <p className="text-xs text-slate-300 mt-1">{lightboxImage.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
