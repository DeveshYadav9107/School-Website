'use client';

import React, { useState, useEffect } from 'react';
import { AGA_DATA } from '@/data/academyData';
import { MapPin, Calendar, ChevronRight, X, Printer, Maximize2, ArrowRight, Sparkles } from 'lucide-react';
import { Emblem } from './Emblem';
import { RevealOnScroll } from './RevealOnScroll';

export function NoticeBoardEvents({ onEnquireEvent, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [selectedEventPoster, setSelectedEventPoster] = useState(null);

  const categories = ['All', 'Admissions', 'Events', 'Careers'];

  const filteredNotices =
    activeCategory === 'All'
      ? AGA_DATA.notices
      : AGA_DATA.notices.filter((n) => n.category.toLowerCase() === activeCategory.toLowerCase());

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setSelectedEventPoster(null);
        setSelectedNotice(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleRegisterEvent = (eventItem) => {
    setSelectedEventPoster(null);
    if (onEnquireEvent) {
      onEnquireEvent(eventItem.preferredCampus, eventItem.title);
    } else if (onNavigate) {
      onNavigate('admissions');
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: LIVE NOTICE BOARD & CIRCULARS */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll variant="fade-up">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                    Official Dispatches
                  </span>
                  <h2 className="text-2xl font-extrabold text-navy-800 font-heading">
                    Live Notice Board
                  </h2>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                        activeCategory === cat
                          ? 'bg-navy-800 text-white shadow-sm'
                          : 'bg-white text-slate-700 border border-slate-200 hover:border-gold-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            <div className="space-y-3">
              {filteredNotices.map((notice, idx) => (
                <RevealOnScroll key={notice.id} delay={idx * 60} variant="fade-up">
                  <div
                    onClick={() => setSelectedNotice(notice)}
                    className="group p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl card-glow cursor-pointer flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-navy-50 text-navy-800 rounded-lg flex flex-col items-center justify-center border border-navy-100 group-hover:bg-gold-50 group-hover:border-gold-300 transition-colors">
                      <span className="text-[10px] font-bold uppercase leading-none">
                        {notice.date.split(' ')[1]}
                      </span>
                      <span className="text-base font-extrabold leading-none mt-1 text-gold-600">
                        {notice.date.split(' ')[0]}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span
                          className={`px-2 py-0.5 text-[11px] font-semibold rounded-full ${
                            notice.badge.includes('USP')
                              ? 'bg-gold-500 text-navy-950 font-extrabold'
                              : notice.badge.includes('Scholarship')
                              ? 'bg-emerald-100 text-emerald-800'
                              : notice.badge.includes('Registration')
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-navy-100 text-navy-800'
                          }`}
                        >
                          {notice.badge}
                        </span>
                        <span className="text-xs text-slate-600 font-medium">{notice.category}</span>
                        {notice.isNew && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-white animate-pulse">
                            NEW
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-navy-800 transition-colors line-clamp-2">
                        {notice.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{notice.summary}</p>
                    </div>
                    <div className="text-slate-400 group-hover:text-gold-500 transition-colors self-center">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* RIGHT: REAL 2027 FEATURED EVENTS WITH CLICKABLE POSTERS */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll variant="fade-up">
              <div className="pb-2 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                    2027 Campus Calendar
                  </span>
                  <h2 className="text-2xl font-extrabold text-navy-800 font-heading">
                    Featured 2027 Events
                  </h2>
                </div>
                <span className="text-xs text-slate-500 font-medium">
                  Click any poster to view full screen
                </span>
              </div>
            </RevealOnScroll>

            <div className="space-y-5">
              {AGA_DATA.events.map((event, idx) => (
                <RevealOnScroll key={event.id} delay={idx * 80} variant="fade-up">
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden card-glow flex flex-col sm:flex-row">
                    {/* Crisp Poster Container (object-contain so text/borders never crop) */}
                    <div
                      onClick={() => setSelectedEventPoster(event)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedEventPoster(event);
                      }}
                      aria-label={`View full poster for ${event.title}`}
                      className="sm:w-52 bg-navy-950 p-2 flex items-center justify-center relative cursor-pointer group flex-shrink-0"
                    >
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-56 sm:h-60 object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 text-[10px] font-bold shadow">
                        <Maximize2 className="w-2.5 h-2.5" />
                        Poster
                      </span>
                    </div>

                    {/* Event Info & Register CTA */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold text-navy-950 bg-gold-400/90 rounded-full">
                            <Calendar className="w-3 h-3" />
                            {event.fullDate}
                          </span>
                          <span className="text-[11px] font-semibold text-navy-700 bg-navy-50 px-2 py-0.5 rounded-full">
                            {event.category}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-extrabold text-navy-800 font-heading leading-snug">
                          {event.title}
                        </h3>

                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span>{event.badge}</span>
                        </div>

                        <p className="text-xs text-slate-600 flex items-start gap-1.5 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-gold-600 flex-shrink-0 mt-0.5" />
                          <span>{event.campus}</span>
                        </p>

                        <p className="text-xs text-slate-600 leading-relaxed">{event.extras}</p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => handleRegisterEvent(event)}
                          className="flex-1 py-2 px-3.5 bg-navy-800 hover:bg-gold-500 text-white hover:text-navy-950 font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <span>Register / Enquire</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedEventPoster(event)}
                          className="py-2 px-3 bg-slate-100 hover:bg-slate-200 text-navy-800 font-semibold rounded-lg text-xs transition-colors"
                        >
                          View Poster
                        </button>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Circular Reader Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 bg-navy-950 text-white flex justify-between items-center border-b border-navy-800">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                RMS Group Official Circular
              </span>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="text-slate-400 hover:text-white p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 printable-area">
              <div className="border-b-2 border-navy-800 pb-4 mb-5 text-center">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <Emblem className="w-10 h-10" />
                  <div className="text-left">
                    <h2 className="text-lg font-bold text-navy-800 tracking-tight leading-none">
                      {AGA_DATA.school.groupName}
                    </h2>
                    <p className="text-[11px] text-slate-500 font-medium">
                      CBSE Affiliation No. {AGA_DATA.school.affiliationNo} | Helplines: {AGA_DATA.school.phone}, {AGA_DATA.school.phoneAlt}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-500">{AGA_DATA.school.address}</p>
                <div className="mt-3 inline-block bg-navy-50 text-navy-900 px-4 py-1 rounded text-xs font-bold uppercase tracking-wider border border-navy-200">
                  Official School Notice
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-600 mb-4 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <div><strong>Ref:</strong> {selectedNotice.id}</div>
                <div><strong>Date:</strong> {selectedNotice.date}</div>
                <div><strong>Category:</strong> {selectedNotice.category}</div>
              </div>

              <div className="mb-4">
                <span className="text-xs font-bold uppercase text-gold-600 tracking-wide">Subject:</span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">{selectedNotice.title}</h3>
              </div>

              <div
                className="text-sm text-slate-700 leading-relaxed mb-6 font-normal"
                dangerouslySetInnerHTML={{ __html: selectedNotice.content }}
              />

              <div className="border-t border-slate-200 pt-4 flex justify-between items-end">
                <div className="text-xs text-slate-500">
                  <p>{AGA_DATA.school.groupName}</p>
                  <p>{AGA_DATA.school.tagline}</p>
                </div>
                <div className="text-right">
                  <div className="font-serif text-xl text-navy-800 italic font-semibold">
                    Mr. Surender Singh
                  </div>
                  <p className="text-xs font-bold text-slate-800">Principal / Director</p>
                  <p className="text-[10px] text-slate-500">RMS Group of Schools</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print Notice
              </button>
              <div className="flex items-center gap-2">
                {selectedNotice.preferredCampus && (
                  <button
                    type="button"
                    onClick={() => {
                      const campus = selectedNotice.preferredCampus;
                      setSelectedNotice(null);
                      if (onEnquireEvent) onEnquireEvent(campus, selectedNotice.title);
                    }}
                    className="px-4 py-2 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-lg text-xs transition-colors"
                  >
                    Enquire Now
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="px-4 py-2 bg-navy-800 text-white hover:bg-navy-700 font-semibold rounded-lg text-xs transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Event Poster Lightbox Modal */}
      {selectedEventPoster && (
        <div
          onClick={() => setSelectedEventPoster(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setSelectedEventPoster(null)}
            aria-label="Close Full Event Poster"
            className="absolute top-5 right-5 text-slate-300 hover:text-white p-2 rounded-full bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-navy-950 border-2 border-gold-500/60 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
          >
            <div className="p-3 sm:p-4 bg-black/50 flex items-center justify-center overflow-hidden">
              <img
                src={selectedEventPoster.image}
                alt={selectedEventPoster.title}
                className="max-h-[65vh] w-auto object-contain rounded-lg"
              />
            </div>

            <div className="p-5 bg-navy-900 text-white border-t border-gold-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                  {selectedEventPoster.fullDate} • {selectedEventPoster.campus}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold font-heading text-white mt-0.5">
                  {selectedEventPoster.title}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">{selectedEventPoster.badge}</p>
              </div>

              <button
                type="button"
                onClick={() => handleRegisterEvent(selectedEventPoster)}
                className="w-full sm:w-auto px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 flex-shrink-0"
              >
                <span>Register / Enquire</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
