'use client';

import React from 'react';
import { AGA_DATA } from '@/data/academyData';
import { RevealOnScroll } from './RevealOnScroll';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  CheckCircle2,
  FileText,
  Home,
  Award,
  BookOpen,
} from 'lucide-react';

export function VisitCampuses({ highlightedCampusId = null }) {
  const campusIcons = {
    'little-blossom': <BookOpen className="w-5 h-5 text-gold-400" />,
    'public-school': <Award className="w-5 h-5 text-gold-400" />,
    'world-school': <Home className="w-5 h-5 text-gold-400" />,
    'career-line': <CheckCircle2 className="w-5 h-5 text-gold-400" />,
  };

  return (
    <section id="visit" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header + Prominent School Visiting Hours Banner */}
        <RevealOnScroll variant="fade-up">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-700 bg-gold-50 px-3.5 py-1 rounded-full border border-gold-300">
              In-Person Admissions, Counseling &amp; Campus Visits
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-800 font-heading">
              Visit Our Campuses
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              We welcome parents, students, and teaching aspirants to visit any of our 4 RMS campuses directly for guided tours, fee counseling, scholarship queries, or walk-in interviews.
            </p>
          </div>
        </RevealOnScroll>

        {/* Visiting Hours & Global Helpline Bar */}
        <RevealOnScroll variant="fade-up" delay={60}>
          <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white rounded-2xl p-5 sm:p-6 border-2 border-gold-500/50 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
              <div className="w-12 h-12 rounded-2xl bg-gold-500/20 border border-gold-400/50 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-gold-400" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400 block">
                  Official School Office &amp; Visiting Hours
                </span>
                <p className="text-lg sm:text-xl font-extrabold font-heading text-white mt-0.5">
                  {AGA_DATA.school.visitingHours}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  {AGA_DATA.school.transportHighlight} • {AGA_DATA.school.board}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="tel:+919728035202"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold text-xs sm:text-sm transition-all shadow hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call 9728035202</span>
              </a>
              <a
                href="tel:+917988720175"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-800 hover:bg-navy-700 text-gold-300 border border-gold-400/50 font-bold text-xs sm:text-sm transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call 7988720175</span>
              </a>
            </div>
          </div>
        </RevealOnScroll>

        {/* All 4 Campus Cards with Direct Call, WhatsApp & Get Directions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AGA_DATA.campuses.map((campus, idx) => {
            const isHighlighted = highlightedCampusId === campus.id;
            const isHostelCampus = campus.id === 'world-school';
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(campus.mapsQuery)}`;
            const whatsappUrl = `https://wa.me/919728035202?text=${encodeURIComponent(
              `Namaste! I would like to visit ${campus.name} (${campus.shortLocation}) regarding admissions / enquiries.`
            )}`;

            return (
              <RevealOnScroll key={campus.id} delay={idx * 70} variant="fade-up" className="h-full">
                <div
                  id={`visit-${campus.id}`}
                  className={`h-full rounded-3xl p-6 sm:p-7 border-2 transition-all duration-300 flex flex-col justify-between card-glow ${
                    isHighlighted
                      ? 'bg-amber-50/70 border-gold-500 ring-4 ring-gold-400/30 shadow-2xl'
                      : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-navy-800 flex items-center justify-center flex-shrink-0 shadow-sm border border-gold-500/30">
                          {campusIcons[campus.id]}
                        </div>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600 block">
                            Branch 0{idx + 1} • {campus.wingType}
                          </span>
                          <h3 className="text-lg sm:text-xl font-extrabold text-navy-800 font-heading">
                            {campus.name}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        {isHighlighted && (
                          <span className="px-2.5 py-1 rounded-full bg-navy-900 text-gold-300 text-[10px] font-extrabold uppercase tracking-wider animate-pulse">
                            Selected Campus
                          </span>
                        )}
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                            isHostelCampus
                              ? 'bg-gold-500 text-navy-950 shadow-sm'
                              : 'bg-navy-50 text-navy-800 border border-navy-200'
                          }`}
                        >
                          {campus.highlightBadge}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                      <div className="flex items-start gap-2 text-slate-800 font-semibold">
                        <MapPin className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                        <span>{campus.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Clock className="w-4 h-4 text-navy-700 flex-shrink-0" />
                        <span>Office Hours: {AGA_DATA.school.visitingHours}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{campus.description}</p>
                  </div>

                  {/* Interactive Actions: Call 1, Call 2, WhatsApp Inquiry, Get Directions */}
                  <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <a
                      href="tel:+919728035202"
                      className="py-2.5 px-2.5 rounded-xl bg-navy-800 hover:bg-navy-900 text-white font-bold text-[11px] transition-colors flex items-center justify-center gap-1 shadow-sm"
                    >
                      <Phone className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                      <span>9728035202</span>
                    </a>

                    <a
                      href="tel:+917988720175"
                      className="py-2.5 px-2.5 rounded-xl bg-navy-50 hover:bg-navy-100 text-navy-900 border border-navy-200 font-bold text-[11px] transition-colors flex items-center justify-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                      <span>7988720175</span>
                    </a>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition-colors flex items-center justify-center gap-1 shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold text-[11px] transition-colors flex items-center justify-center gap-1 shadow-sm"
                    >
                      <Navigation className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Helpful Offline Admission Visit Checklist */}
        <RevealOnScroll variant="fade-up" delay={120}>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-gold-100 text-gold-800 flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-extrabold text-navy-800 font-heading">
                  Documents to Carry When Visiting for Admissions / Walk-In Interviews
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  <strong>For Student Admissions:</strong> Child&apos;s Birth Certificate, Previous Class Report Card / Transfer Certificate (TC), Passport Photos &amp; Parent ID Proof. &nbsp;|&nbsp;{' '}
                  <strong>For Faculty Walk-In:</strong> Updated CV/Resume, Qualification Certificates (CBSE Norms) &amp; Experience Letters.
                </p>
              </div>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-navy-900 text-gold-300 text-xs font-bold whitespace-nowrap">
              In-Campus Verification Only
            </span>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
