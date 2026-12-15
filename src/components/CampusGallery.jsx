'use client';

import React, { useState, useEffect } from 'react';
import { AGA_DATA } from '@/data/academyData';
import { X, ChevronLeft, ChevronRight, ArrowRight, Maximize2 } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

export function CampusGallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = [
    { id: 'all', label: 'All Photos' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'events', label: 'Events' },
    { id: 'campus', label: 'Campus Life' },
    { id: 'announcements', label: 'Announcements' },
  ];

  const filteredItems =
    activeFilter === 'all'
      ? AGA_DATA.gallery
      : AGA_DATA.gallery.filter((item) =>
          Array.isArray(item.categories)
            ? item.categories.includes(activeFilter)
            : item.category === activeFilter
        );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : 0));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : undefined;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center gap-2 flex-wrap pb-4">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setActiveFilter(f.id);
              setLightboxIndex(null);
            }}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeFilter === f.id
                ? 'bg-navy-800 text-white shadow ring-2 ring-gold-400/50'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Framed cards with object-contain inside Dark Navy container so text/posters never crop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <RevealOnScroll key={item.id} delay={(index % 6) * 60} variant="fade-up" className="h-full">
            <div
              onClick={() => setLightboxIndex(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setLightboxIndex(index);
              }}
              className="h-full group rounded-2xl border border-slate-200 card-glow bg-white overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-navy-950 p-2.5 flex items-center justify-center overflow-hidden">
                <img
                  src={item.thumb}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 text-[11px] font-bold bg-gold-500 text-navy-950 rounded-full shadow">
                    {item.categoryLabel}
                  </span>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="p-1.5 rounded-full bg-navy-900/90 text-gold-400 border border-gold-400/50 inline-flex items-center justify-center shadow">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between bg-white border-t border-slate-100">
                <div>
                  <h4 className="text-navy-900 font-bold text-sm sm:text-base leading-snug group-hover:text-navy-700">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center text-gold-700 text-xs font-bold gap-1">
                  <span>Click to enlarge poster / photo</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>

      {currentLightboxItem && lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close Gallery Lightbox"
            className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-full bg-white/10 transition-colors z-20"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0));
            }}
            aria-label="Previous Gallery Item"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : 0));
            }}
            aria-label="Next Gallery Item"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center"
          >
            <div className="relative max-h-[72vh] rounded-2xl overflow-hidden shadow-2xl bg-navy-950 p-2 border border-gold-500/40">
              <img
                src={currentLightboxItem.src}
                alt={currentLightboxItem.title}
                className="max-h-[68vh] w-auto object-contain mx-auto rounded-lg"
              />
            </div>
            <div className="mt-4 text-center max-w-xl text-white">
              <div className="flex items-center justify-center gap-3 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gold-500 text-navy-950">
                  {currentLightboxItem.categoryLabel}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <h3 className="text-lg font-bold font-heading text-gold-300">{currentLightboxItem.title}</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{currentLightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
