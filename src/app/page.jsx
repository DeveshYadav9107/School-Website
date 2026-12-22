'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { MetricsStrip } from '@/components/MetricsStrip';
import { CampusBranches } from '@/components/CampusBranches';
import { PrincipalWelcome } from '@/components/PrincipalWelcome';
import { AcademicWings } from '@/components/AcademicWings';
import { NoticeBoardEvents } from '@/components/NoticeBoardEvents';
import { FacilitiesShowcase } from '@/components/FacilitiesShowcase';
import { StudentAchievements } from '@/components/StudentAchievements';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { FeeEstimator } from '@/components/FeeEstimator';
import { CampusMediaGallery } from '@/components/CampusMediaGallery';
import { MandatoryDisclosure } from '@/components/MandatoryDisclosure';
import { CareersRecruitment } from '@/components/CareersRecruitment';
import { VisitCampuses } from '@/components/VisitCampuses';
import { Footer } from '@/components/Footer';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { useToast } from '@/context/ToastContext';
import { AGA_DATA } from '@/data/academyData';
import { Eye, Shield, Briefcase, MapPin, ArrowRight } from 'lucide-react';

export default function Home() {
  const { showToast } = useToast();
  const [activeSection, setActiveSection] = useState('top');
  const [highlightedCampusId, setHighlightedCampusId] = useState(null);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#top');
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  };

  const handleVisitCampus = (campusId = null) => {
    if (campusId) {
      setHighlightedCampusId(campusId);
      const matched = AGA_DATA.campuses.find((c) => c.id === campusId);
      if (matched) {
        showToast(
          `Visit ${matched.name} (${matched.shortLocation}) • Mon–Sat, 8:30 AM – 2:30 PM`,
          'info'
        );
      }
    }
    scrollToSection('visit');
  };

  // Scrollspy tracking for smooth single-scroll Landing Page
  useEffect(() => {
    const sectionIds = [
      'top',
      'about',
      'campuses',
      'academics',
      'media',
      'events',
      'careers',
      'disclosure',
      'visit',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target?.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.01,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && sectionIds.includes(initialHash) && initialHash !== 'top') {
      setTimeout(() => {
        document.getElementById(initialHash)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* 1. HERO SECTION (Dark Surface) */}
        <div data-nav-surface="dark">
          <Hero onNavigate={scrollToSection} onVisitCampus={handleVisitCampus} />
        </div>

        {/* 2. KEY METRICS STRIP (Light Surface) */}
        <div data-nav-surface="light">
          <MetricsStrip />
        </div>

        {/* 3. FACULTY RECRUITMENT HIGHLIGHT STRIP (Warm Paper Surface - smooth transition into #about) */}
        <section
          data-nav-surface="light"
          className="bg-gold-50 border-b border-gold-200 text-navy-950 py-3.5"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-800 text-gold-300 font-bold text-[11px] uppercase tracking-wider">
                <Briefcase className="w-3.5 h-3.5" />
                Faculty Recruitment
              </span>
              <span className="text-navy-900 font-medium text-center sm:text-left">
                Highly Energetic &amp; Well Experienced Faculty Required (Coaching, PGT, TGT, PRT, Mother Teacher &amp; Staff) —{' '}
                <strong className="text-navy-950">Salary No Bar for Deserving Candidates</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('careers')}
              className="px-4 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold text-xs transition-colors flex items-center gap-1.5 flex-shrink-0 shadow-sm"
            >
              <span>Walk-In Careers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* 4. ABOUT & LEADERSHIP SECTION (#about) */}
        <section id="about" data-nav-surface="light" className="py-16 lg:py-24 bg-slate-50 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <RevealOnScroll variant="fade-up">
              <PrincipalWelcome onVisitCampus={handleVisitCampus} />
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <RevealOnScroll variant="fade-up" delay={0}>
                <div className="h-full p-8 bg-white rounded-2xl border border-slate-200 card-glow">
                  <div className="w-12 h-12 bg-navy-800 text-gold-400 rounded-xl flex items-center justify-center mb-4">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy-800 font-heading mb-3">Our Vision</h2>
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">
                    &ldquo;{AGA_DATA.school.tagline}&rdquo; — To build resilient, ethical, and academically confident learners equipped for university studies, competitive milestones, and responsible citizenship.
                  </p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll variant="fade-up" delay={90}>
                <div className="h-full p-8 bg-white rounded-2xl border border-slate-200 card-glow">
                  <div className="w-12 h-12 bg-navy-800 text-gold-400 rounded-xl flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy-800 font-heading mb-3">Our Integrated Mission</h2>
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">
                    Through <strong>{AGA_DATA.school.uspHindi}</strong>, we unite CBSE school instruction (Affiliation No. {AGA_DATA.school.affiliationNo}) with RMS Career Line competitive mentoring, hostel hospitality at Sulkha, and GPS transport on all routes.
                  </p>
                </div>
              </RevealOnScroll>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { num: '01', title: 'School + Coaching', desc: 'Integrated CBSE Academics & Career Line Coaching delivered smoothly under one single fee.' },
                { num: '02', title: 'Co-Curricular Confidence', desc: 'Talent Hunt stages, Bal Bhawan Declamation Contests, music, painting, and leadership growth.' },
                { num: '03', title: 'Hostel & Safety Care', desc: 'Structured residential hostel at RMS World School (Sulkha) with GPS bus access on every route.' },
                { num: '04', title: 'Merit Accessibility', desc: 'Up to 100% fee concession opportunities via the annual Admission-cum-Scholarship Test.' },
              ].map((pillar, i) => (
                <RevealOnScroll key={pillar.num} delay={i * 75} variant="fade-up">
                  <div className="h-full p-6 bg-white rounded-xl border border-slate-200 shadow-sm text-center card-glow">
                    <span className="text-3xl font-black text-gold-500 font-heading">{pillar.num}</span>
                    <h3 className="text-base font-bold text-navy-800 mt-2">{pillar.title}</h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{pillar.desc}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* 5. OUR CAMPUSES & BRANCHES (#campuses) */}
        <div data-nav-surface="light">
          <CampusBranches onVisitCampus={handleVisitCampus} />
        </div>

        {/* 6. ACADEMICS, STREAMS & INFORMATIONAL ADMISSIONS / FEE GUIDE (#academics) */}
        <section id="academics" data-nav-surface="light" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <AcademicWings onVisitCampus={handleVisitCampus} />

            {/* Senior Secondary Streams */}
            <div className="space-y-8">
              <RevealOnScroll variant="fade-up">
                <div className="text-center max-w-2xl mx-auto">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-600">Class XI &amp; XII All Streams</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading mt-2">
                    Senior Secondary Subject Choices
                  </h2>
                </div>
              </RevealOnScroll>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <RevealOnScroll delay={0} variant="fade-up">
                  <div className="h-full bg-white rounded-2xl p-6 border-2 border-navy-800 shadow-sm flex flex-col justify-between card-glow">
                    <div>
                      <span className="px-3 py-1 bg-navy-800 text-white text-xs font-bold rounded-full">Science Stream</span>
                      <h3 className="text-lg font-bold text-navy-800 font-heading mt-3">Medical &amp; Non-Medical</h3>
                      <p className="text-xs text-slate-600 mt-1 mb-4">Integrated with RMS Career Line NEET / JEE &amp; foundation coaching.</p>
                      <div className="space-y-2 text-xs text-slate-700">
                        <div className="p-2 bg-slate-50 rounded"><strong>Core:</strong> English Core, Physics, Chemistry</div>
                        <div className="p-2 bg-slate-50 rounded"><strong>Elective 1:</strong> Mathematics or Biology</div>
                        <div className="p-2 bg-slate-50 rounded"><strong>Coaching Benefit:</strong> {AGA_DATA.school.uspHindi}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVisitCampus('world-school')}
                      className="mt-6 w-full py-2.5 bg-navy-50 text-navy-800 hover:bg-gold-500 hover:text-navy-950 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Visit School for Admission</span>
                    </button>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll delay={90} variant="fade-up">
                  <div className="h-full bg-white rounded-2xl p-6 border-2 border-gold-400 shadow-sm flex flex-col justify-between card-glow">
                    <div>
                      <span className="px-3 py-1 bg-gold-500 text-navy-950 text-xs font-bold rounded-full">Commerce Stream</span>
                      <h3 className="text-lg font-bold text-navy-800 font-heading mt-3">Business &amp; Economics</h3>
                      <p className="text-xs text-slate-600 mt-1 mb-4">Strong foundations in Accountancy, Business Studies &amp; CUET preparation.</p>
                      <div className="space-y-2 text-xs text-slate-700">
                        <div className="p-2 bg-slate-50 rounded"><strong>Core:</strong> English Core, Accountancy, Business Studies</div>
                        <div className="p-2 bg-slate-50 rounded"><strong>Elective 1:</strong> Economics or Mathematics</div>
                        <div className="p-2 bg-slate-50 rounded"><strong>Elective 2:</strong> Hindi / Physical Ed / Informatics</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVisitCampus('public-school')}
                      className="mt-6 w-full py-2.5 bg-gold-50 text-navy-800 hover:bg-gold-500 hover:text-navy-950 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Visit School for Admission</span>
                    </button>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll delay={180} variant="fade-up">
                  <div className="h-full bg-white rounded-2xl p-6 border-2 border-slate-300 shadow-sm flex flex-col justify-between card-glow">
                    <div>
                      <span className="px-3 py-1 bg-slate-800 text-white text-xs font-bold rounded-full">Humanities Stream</span>
                      <h3 className="text-lg font-bold text-navy-800 font-heading mt-3">Liberal Arts &amp; Civics</h3>
                      <p className="text-xs text-slate-600 mt-1 mb-4">Preparedness for civil services aptitude, CUET, law &amp; humanities careers.</p>
                      <div className="space-y-2 text-xs text-slate-700">
                        <div className="p-2 bg-slate-50 rounded"><strong>Core:</strong> English Core, Political Science, Geography</div>
                        <div className="p-2 bg-slate-50 rounded"><strong>Elective 1:</strong> History or Economics</div>
                        <div className="p-2 bg-slate-50 rounded"><strong>Elective 2:</strong> Hindi Core, Physical Education</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleVisitCampus('public-school')}
                      className="mt-6 w-full py-2.5 bg-slate-100 text-navy-800 hover:bg-gold-500 hover:text-navy-950 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Visit School for Admission</span>
                    </button>
                  </div>
                </RevealOnScroll>
              </div>
            </div>

            {/* Informational Campus Admission Process */}
            <div className="space-y-8">
              <RevealOnScroll variant="fade-up">
                <div className="text-center max-w-2xl mx-auto">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                    Offline Campus Office Admission Process
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading mt-1">
                    4-Step Campus Admission Guide
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Admissions are completed personally at our school offices — {AGA_DATA.school.visitingHours}.
                  </p>
                </div>
              </RevealOnScroll>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { step: '1', title: 'Visit School Office', desc: 'Walk into any of our 4 branches between Monday & Saturday (8:30 AM – 2:30 PM) to meet admissions counselors.', isGold: false },
                  { step: '2', title: 'Campus Tour & Test', desc: 'Experience classrooms & hostel facilities; appear for the 10 Jan 2027 Scholarship Test (up to 100% fee concession).', isGold: false },
                  { step: '3', title: 'Document Verification', desc: "Verify the child's Birth Certificate, previous class Report Card / TC, photographs, and parent ID at the desk.", isGold: false },
                  { step: '4', title: 'Single Fee Enrolment', desc: 'Confirm admission under "अब स्कूल और कोचिंग एक ही फीस में" with optional hostel or GPS transport.', isGold: true },
                ].map((s, idx) => (
                  <RevealOnScroll key={s.step} delay={idx * 75} variant="fade-up">
                    <div className="h-full p-6 bg-white rounded-2xl border border-slate-200 card-glow">
                      <span className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center mb-4 ${s.isGold ? 'bg-gold-500 text-navy-950' : 'bg-navy-800 text-gold-400'}`}>
                        {s.step}
                      </span>
                      <h3 className="text-base font-bold text-navy-800 font-heading">{s.title}</h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>

            {/* Indicative Read-Only Fee & Transport Reference */}
            <FeeEstimator onVisitCampus={handleVisitCampus} />
          </div>
        </section>

        {/* 7. CAMPUS MEDIA & VIDEO GALLERY (#media) */}
        <div data-nav-surface="light">
          <CampusMediaGallery onVisitCampus={handleVisitCampus} />
        </div>

        {/* 8. PILLARS, BAL BHAWAN STUDENT ACHIEVEMENT & PARENT TESTIMONIAL */}
        <section data-nav-surface="light" className="py-16 lg:py-24 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FacilitiesShowcase onNavigate={scrollToSection} onVisitCampus={handleVisitCampus} />
            <StudentAchievements onNavigate={scrollToSection} onVisitCampus={handleVisitCampus} />
            <TestimonialsCarousel />
          </div>
        </section>

        {/* 9. LIVE NOTICE BOARD & REAL 2027 FEATURED EVENTS (#events) */}
        <div data-nav-surface="light">
          <NoticeBoardEvents onVisitCampus={handleVisitCampus} />
        </div>

        {/* 10. CAREERS / FACULTY RECRUITMENT SECTION (#careers) */}
        <div data-nav-surface="light">
          <CareersRecruitment onVisitCampus={handleVisitCampus} />
        </div>

        {/* 11. CBSE MANDATORY PUBLIC DISCLOSURE (#disclosure) */}
        <section id="disclosure" data-nav-surface="light" className="py-16 lg:py-24 bg-white border-t border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <RevealOnScroll variant="fade-up">
              <div className="text-center max-w-3xl mx-auto space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-700 bg-gold-50 px-3.5 py-1 rounded-full border border-gold-300">
                  Regulatory Compliance • Appendix-IX
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-800 font-heading">
                  CBSE Mandatory Public Disclosure (Aff. No. {AGA_DATA.school.affiliationNo})
                </h2>
                <p className="text-slate-600 text-sm sm:text-base">
                  Statutory institutional information, leadership details, safety certificates &amp; board performance records.
                </p>
              </div>
            </RevealOnScroll>

            <MandatoryDisclosure />
          </div>
        </section>

        {/* 12. DEDICATED VISIT OUR CAMPUSES SECTION (#visit) */}
        <div data-nav-surface="light">
          <VisitCampuses highlightedCampusId={highlightedCampusId} />
        </div>

        {/* FINAL GOLD CTA STRIP */}
        <section data-nav-surface="light" className="bg-gradient-to-r from-gold-500 via-gold-600 to-amber-600 text-navy-950 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <span className="inline-block px-3 py-0.5 rounded-full bg-navy-950 text-gold-400 text-xs font-extrabold mb-2">
                {AGA_DATA.school.uspHindi}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight text-navy-950">
                {AGA_DATA.school.tagline}
              </h2>
              <p className="text-sm text-navy-900 font-medium mt-1">
                Visit any of our 4 RMS Campuses ({AGA_DATA.school.visitingHours}) • Helplines: {AGA_DATA.school.phone}, {AGA_DATA.school.phoneAlt}
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <button
                type="button"
                onClick={() => scrollToSection('visit')}
                className="px-6 py-3 bg-navy-950 hover:bg-navy-900 text-white font-bold rounded-xl text-sm shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-gold-400" />
                <span>Visit School Now</span>
              </button>
              <a
                href="tel:+919728035202"
                className="px-5 py-3 bg-white/85 hover:bg-white text-navy-950 font-bold rounded-xl text-sm transition-colors"
              >
                Call 9728035202
              </a>
            </div>
          </div>
        </section>
      </main>

      <div data-nav-surface="dark">
        <Footer onNavigate={scrollToSection} onVisitCampus={handleVisitCampus} />
      </div>

      <ScrollToTopButton />
    </>
  );
}
