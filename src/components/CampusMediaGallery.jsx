'use client';

import React, { useState, useRef, useEffect } from 'react';
import { CAMPUS_VIDEOS } from '@/data/campusVideos';
import { CampusGallery } from './CampusGallery';
import { RevealOnScroll } from './RevealOnScroll';
import { Play, Video, Image as ImageIcon, MapPin, Clock, X, Film } from 'lucide-react';

export function CampusMediaGallery({ onVisitCampus }) {
  const [activeMediaTab, setActiveMediaTab] = useState('videos');
  const [activeVideoCategory, setActiveVideoCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);
  const [erroredIds, setErroredIds] = useState({});
  const [modalVideoError, setModalVideoError] = useState(false);
  const videoRef = useRef(null);

  const videoCategories = ['All', 'Campus Tour', 'Activities', 'Events'];

  const filteredVideos =
    activeVideoCategory === 'All'
      ? CAMPUS_VIDEOS
      : CAMPUS_VIDEOS.filter((v) => v.category === activeVideoCategory);

  const closeVideoModal = () => {
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch {
        // Ignore media reset exceptions if stream unloaded
      }
    }
    setActiveVideo(null);
    setModalVideoError(false);
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && activeVideo) {
        closeVideoModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeVideo]);

  const handleVideoError = (videoId) => {
    setErroredIds((prev) => ({ ...prev, [videoId]: true }));
  };

  return (
    <section id="media" className="py-16 lg:py-24 bg-white border-t border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <RevealOnScroll variant="fade-up">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-700 bg-gold-50 px-3.5 py-1 rounded-full border border-gold-300">
              Real School Glimpses &amp; Video Reels
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-800 font-heading">
              Campus Media &amp; Video Gallery
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Watch campus life videos or explore event posters, Bal Bhawan honours, and activity showcases across all RMS branches.
            </p>
          </div>
        </RevealOnScroll>

        {/* Videos | Photos Tab Switcher */}
        <div className="flex items-center justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200 shadow-inner gap-1.5">
            <button
              type="button"
              onClick={() => setActiveMediaTab('videos')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeMediaTab === 'videos'
                  ? 'bg-navy-800 text-white shadow-md'
                  : 'text-slate-700 hover:text-navy-900'
              }`}
            >
              <Video className="w-4 h-4 text-gold-400" />
              <span>Campus Videos ({CAMPUS_VIDEOS.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMediaTab('photos')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeMediaTab === 'photos'
                  ? 'bg-navy-800 text-white shadow-md'
                  : 'text-slate-700 hover:text-navy-900'
              }`}
            >
              <ImageIcon className="w-4 h-4 text-gold-400" />
              <span>Photos &amp; Posters</span>
            </button>
          </div>
        </div>

        {/* VIDEOS VIEW */}
        {activeMediaTab === 'videos' && (
          <div className="space-y-8">
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {videoCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveVideoCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeVideoCategory === cat
                      ? 'bg-navy-800 text-white shadow ring-2 ring-gold-400/50'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((vid, idx) => {
                const canRenderVideoElement = vid.available && !erroredIds[vid.id];

                return (
                  <RevealOnScroll key={vid.id} delay={idx * 75} variant="fade-up" className="h-full">
                    <div
                      onClick={() => {
                        setModalVideoError(!canRenderVideoElement);
                        setActiveVideo(vid);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          setModalVideoError(!canRenderVideoElement);
                          setActiveVideo(vid);
                        }
                      }}
                      aria-label={`Play video: ${vid.title}`}
                      className="h-full bg-white rounded-2xl border border-slate-200 overflow-hidden card-glow cursor-pointer group flex flex-col"
                    >
                      {/* Clean Framed Video Preview Window (Supports both vertical 9:16 & horizontal 16:9) */}
                      <div className="relative aspect-[16/10] bg-navy-950 overflow-hidden flex items-center justify-center">
                        {/* Ambient Blurred Poster Backdrop */}
                        <img
                          src={vid.poster}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover opacity-25 blur-sm scale-110 pointer-events-none"
                        />

                        {canRenderVideoElement ? (
                          <video
                            src={vid.src}
                            poster={vid.poster}
                            preload="metadata"
                            muted
                            playsInline
                            onError={() => handleVideoError(vid.id)}
                            className="relative z-10 w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        ) : (
                          <img
                            src={vid.poster}
                            alt={vid.title}
                            className="relative z-10 w-full h-full object-contain opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        )}

                        <div className="absolute inset-0 z-10 bg-navy-950/35 group-hover:bg-navy-950/20 transition-colors" />

                        {/* Top Left Category Pill */}
                        <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 text-[11px] font-extrabold shadow">
                          {vid.category}
                        </span>

                        {/* Top Right Duration Pill */}
                        <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-navy-950/85 text-gold-300 border border-gold-400/40 text-[11px] font-mono font-bold shadow">
                          <Clock className="w-3 h-3" />
                          <span>{vid.duration}</span>
                        </span>

                        {/* Centered Animated Gold Play Button Overlay */}
                        <div className="relative z-20 flex items-center justify-center">
                          <span className="absolute w-16 h-16 rounded-full bg-gold-400/35 animate-ping" />
                          <span className="relative w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 flex items-center justify-center shadow-2xl border-2 border-white/80 group-hover:scale-110 transition-transform duration-300">
                            <Play className="w-6 h-6 fill-navy-950 ml-0.5" />
                          </span>
                        </div>
                      </div>

                      {/* Card Meta Details */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <h3 className="text-base font-extrabold text-navy-800 font-heading leading-snug group-hover:text-navy-950">
                            {vid.title}
                          </h3>
                          <p className="text-xs font-semibold text-gold-700 mt-1 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                            <span>{vid.campus}</span>
                          </p>
                          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                            {vid.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-navy-800 group-hover:text-gold-700">
                          <span>{canRenderVideoElement ? 'Watch Campus Video' : 'Preview Highlight Poster'}</span>
                          <span className="px-2 py-0.5 rounded bg-navy-50 text-[11px] font-semibold">
                            {vid.isPortrait ? 'Mobile Reel' : 'Showcase'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        )}

        {/* PHOTOS & POSTERS VIEW */}
        {activeMediaTab === 'photos' && <CampusGallery />}
      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div
          onClick={closeVideoModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
        >
          <button
            type="button"
            onClick={closeVideoModal}
            aria-label="Close Video Player"
            className="absolute top-5 right-5 text-slate-300 hover:text-white p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-20"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-navy-950 border-2 border-gold-500/60 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
          >
            <div className="p-3 sm:p-4 bg-black flex items-center justify-center overflow-hidden min-h-[260px]">
              {!modalVideoError && activeVideo.available && !erroredIds[activeVideo.id] ? (
                <video
                  ref={videoRef}
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  onError={() => {
                    setModalVideoError(true);
                    handleVideoError(activeVideo.id);
                  }}
                  className="max-h-[70vh] w-auto max-w-full rounded-xl outline-none"
                />
              ) : (
                <div className="flex flex-col items-center text-center p-6 space-y-4 max-w-md">
                  <div className="rounded-xl overflow-hidden border border-gold-400/50 bg-navy-900 p-1.5">
                    <img
                      src={activeVideo.poster}
                      alt={activeVideo.title}
                      className="max-h-56 w-auto object-contain rounded-lg mx-auto"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs font-bold">
                      <Film className="w-3.5 h-3.5" />
                      Video Highlight Arriving Soon
                    </span>
                    <p className="text-xs text-slate-300">
                      This highlight video is scheduled for upload. Visit our campus to experience live student activities and facilities in person!
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-5 bg-navy-900 text-white border-t border-gold-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                  {activeVideo.category} • {activeVideo.campus}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold font-heading text-white mt-0.5">
                  {activeVideo.title}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">{activeVideo.description}</p>
              </div>

              {onVisitCampus && (
                <button
                  type="button"
                  onClick={() => {
                    closeVideoModal();
                    onVisitCampus('world-school');
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-xl text-xs transition-colors flex-shrink-0"
                >
                  Visit School
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
