'use client';

import React, { useState } from 'react';
import { AGA_DATA } from '@/data/academyData';
import { useToast } from '@/context/ToastContext';
import { RevealOnScroll } from './RevealOnScroll';
import {
  Briefcase,
  Calendar,
  MapPin,
  Phone,
  Award,
  CheckCircle2,
  Users,
  BookOpen,
  GraduationCap,
  Sparkles,
  Wrench,
  Bell,
} from 'lucide-react';

export function CareersRecruitment({ onVisitCampus }) {
  const { showToast } = useToast();
  const [activeCategory, setActiveCategory] = useState('All');
  const [reminderAdded, setReminderAdded] = useState(false);

  const { careers } = AGA_DATA;
  const categories = ['All', 'Academic Faculty', 'Support & Co-Curricular'];

  const filteredPositions =
    activeCategory === 'All'
      ? careers.positions
      : careers.positions.filter((pos) => pos.category === activeCategory);

  const roleIcons = {
    'coaching-faculty': <Sparkles className="w-6 h-6 text-gold-400" />,
    pgt: <GraduationCap className="w-6 h-6 text-gold-400" />,
    tgt: <BookOpen className="w-6 h-6 text-gold-400" />,
    prt: <Users className="w-6 h-6 text-gold-400" />,
    'mother-teacher': <Award className="w-6 h-6 text-gold-400" />,
    'co-curricular-support': <Wrench className="w-6 h-6 text-gold-400" />,
  };

  const handleSetReminder = () => {
    setReminderAdded(true);
    showToast(
      `Walk-In Interview Reminder saved for ${careers.interview.date} at RMS World School, Sulkha!`,
      'success'
    );
  };

  return (
    <section id="careers" className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Highlighted Walk-In Interview Event Card (Navy & Antique Gold) */}
        <RevealOnScroll variant="fade-up">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white border-2 border-gold-500/60 shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
            <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-gold-500/15 blur-3xl pointer-events-none" />

            <div className="relative z-10 p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/50 text-gold-300 text-xs font-bold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
                    Faculty Recruitment &amp; Walk-In Interview
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold font-heading leading-tight text-white">
                    {careers.headline}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {careers.subheadline}
                  </p>

                  {/* Compensation & Eligibility Highlight Pill */}
                  <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-navy-950/90 border border-gold-400/40 text-gold-300 text-xs sm:text-sm font-bold shadow-inner">
                    <Award className="w-5 h-5 text-gold-400 flex-shrink-0" />
                    <span>{careers.interview.note}</span>
                  </div>

                  {/* Quick Call & Reminder Bar */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href="tel:+919728035202"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold text-xs sm:text-sm transition-all shadow-md hover:-translate-y-0.5"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call 9728035202</span>
                    </a>

                    <a
                      href="tel:+917988720175"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold text-xs sm:text-sm transition-all shadow-md hover:-translate-y-0.5"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call 7988720175</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleSetReminder}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                        reminderAdded
                          ? 'bg-emerald-600/90 border-emerald-400 text-white'
                          : 'bg-navy-800/90 hover:bg-navy-700 border-gold-400/50 text-gold-300 hover:text-white'
                      }`}
                    >
                      {reminderAdded ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Reminder Added</span>
                        </>
                      ) : (
                        <>
                          <Bell className="w-4 h-4" />
                          <span>Add Calendar Reminder</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right Walk-In Date & Venue Card */}
                <div className="lg:col-span-5">
                  <div className="bg-white/5 backdrop-blur-md border border-gold-400/50 rounded-2xl p-6 space-y-5 shadow-xl">
                    <div className="flex items-center justify-between border-b border-white/15 pb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                        Walk-In Schedule
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-gold-500 text-navy-950 text-[11px] font-extrabold">
                        DIRECT WALK-IN
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-400/40 flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-gold-400" />
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                            Interview Date
                          </span>
                          <span className="text-base sm:text-lg font-extrabold text-white font-heading">
                            {careers.interview.date}
                          </span>
                          <span className="text-xs text-gold-300 block mt-0.5">
                            Reporting Time: {careers.interview.time}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-400/40 flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-5 h-5 text-gold-400" />
                        </div>
                        <div>
                          <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                            Venue
                          </span>
                          <span className="text-sm font-bold text-white leading-snug block">
                            {careers.interview.venue}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onVisitCampus && onVisitCampus(careers.interview.campusId)}
                      className="w-full py-3 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-500 hover:to-gold-700 text-navy-950 font-extrabold rounded-xl text-sm shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Walk-In / Visit Campus</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Job Category Filter & Positions Grid */}
        <div className="space-y-8">
          <RevealOnScroll variant="fade-up" delay={100}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                  Current Vacancies (2026–27)
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading mt-1">
                  Explore Open Faculty &amp; Staff Positions
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Filter by category below and carry your CV directly to the campus office for interviews.
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {categories.map((cat) => {
                  const count =
                    cat === 'All'
                      ? careers.positions.length
                      : careers.positions.filter((p) => p.category === cat).length;
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-navy-800 text-white shadow-md ring-2 ring-gold-400/50'
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-gold-400 hover:text-navy-800'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                          isActive ? 'bg-gold-500 text-navy-950' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPositions.map((pos, idx) => (
              <RevealOnScroll key={pos.id} delay={idx * 75} variant="fade-up" className="h-full">
                <div className="h-full bg-white rounded-2xl p-6 border border-slate-200 card-glow flex flex-col justify-between group">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                        {roleIcons[pos.id] || <Briefcase className="w-6 h-6 text-gold-400" />}
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-gold-50 border border-gold-200 text-gold-800 text-[11px] font-bold">
                        {pos.category}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600">
                      {pos.badge}
                    </span>
                    <h4 className="text-lg font-extrabold text-navy-800 font-heading mt-1 group-hover:text-navy-900">
                      {pos.title}
                    </h4>

                    <p className="text-xs font-semibold text-navy-700 bg-navy-50/70 border border-navy-100 rounded-lg p-2.5 mt-2.5 leading-relaxed">
                      {pos.summary}
                    </p>

                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      {pos.details}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pos.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-slate-100 text-slate-700 border border-slate-200 rounded-md text-[11px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-500 font-medium">
                      As per CBSE Norms
                    </span>
                    <button
                      type="button"
                      onClick={() => onVisitCampus && onVisitCampus('world-school')}
                      className="px-4 py-2 bg-navy-800 hover:bg-gold-500 hover:text-navy-950 text-white font-bold rounded-lg text-xs transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Walk-In / Visit Campus</span>
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
