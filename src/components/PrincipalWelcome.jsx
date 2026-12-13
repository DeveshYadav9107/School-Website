'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, Award, Maximize2, X } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

export function PrincipalWelcome({ onNavigate }) {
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
    <section className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll variant="fade-up">
          <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-slate-200 shadow-sm card-glow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col items-center text-center">
                <div
                  onClick={() => setLightboxOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setLightboxOpen(true);
                  }}
                  aria-label="View School Head photo with Sh. Nitin Gadkari in full screen"
                  className="relative w-full max-w-[330px] aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white ring-4 ring-gold-400/40 bg-navy-950 cursor-pointer group"
                >
                  <img
                    src="/images/rms-head-gadkari.jpg"
                    alt="School Head of RMS World School receiving Bharat Shiksha Ratan Samman from Sh. Nitin Gadkari"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-950/95 via-navy-950/70 to-transparent px-3.5 py-2.5 text-white flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-300">
                      School Head &amp; Director
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 text-[10px] font-bold shadow">
                      <Maximize2 className="w-2.5 h-2.5" />
                      View
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 max-w-sm">
                  <h3 className="text-xl font-bold text-navy-800 font-heading">School Head &amp; Director</h3>
                  <p className="text-xs text-slate-700 font-medium">
                    RMS World School • Sulkha, Rewari (Haryana)
                  </p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-50 border border-gold-300 text-navy-900 text-[11px] font-semibold">
                    <Award className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                    <span>Honoured at Bharat Shiksha Ratan Samman by Sh. Nitin Gadkari</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-navy-50 text-navy-800 text-xs font-bold uppercase tracking-wider">
                  From the School Head&apos;s Desk
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading leading-tight">
                  &ldquo;Education is not merely preparing for life; it is empowering young minds to shape it.&rdquo;
                </h2>

                <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-3 font-normal">
                  <p>
                    At RMS World School, we cultivate an ecosystem where every student feels seen, heard, and challenged to exceed their own expectations. Our pedagogy unites CBSE Norms &amp; Curriculum rigour with modern NEP 2020 frameworks—fostering inquiry over memorization and character alongside academic distinction.
                  </p>
                  <p>
                    Located at 11th Milestone, Rewari-Shahjahanpur Road, Sulkha, our institution is committed to delivering national-level educational excellence, disciplined leadership, and holistic mentorship from Nursery through Class XII.
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-100 flex-wrap gap-4">
                  <div>
                    <div className="font-serif text-3xl text-navy-800 italic font-bold tracking-wide">
                      Office of the Head
                    </div>
                    <span className="text-xs text-slate-700 font-medium">School Head &amp; Director, RMS World School</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="text-xs font-bold text-gold-600 hover:text-gold-700 flex items-center gap-1 group"
                  >
                    <span>Meet Our Academic Leadership</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Fullscreen Lightbox for School Head Award Photo */}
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
            className="max-w-3xl w-full flex flex-col items-center"
          >
            <div className="rounded-2xl overflow-hidden border-2 border-gold-500/60 shadow-2xl bg-navy-950">
              <img
                src="/images/rms-head-gadkari.jpg"
                alt="School Head of RMS World School receiving Bharat Shiksha Ratan Samman from Sh. Nitin Gadkari"
                className="max-h-[75vh] w-auto object-contain mx-auto"
              />
            </div>
            <div className="mt-4 text-center text-white">
              <h3 className="text-lg font-bold font-heading text-gold-300">
                Bharat Shiksha Ratan Samman — School Head with Sh. Nitin Gadkari
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Hon&apos;ble Union Minister for Road Transport &amp; Highways, Govt. of India honouring leadership excellence • RMS World School
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
