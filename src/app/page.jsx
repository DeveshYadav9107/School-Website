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
import { AdmissionEnquiryForm } from '@/components/AdmissionEnquiryForm';
import { CampusGallery } from '@/components/CampusGallery';
import { MandatoryDisclosure } from '@/components/MandatoryDisclosure';
import { CareersRecruitment } from '@/components/CareersRecruitment';
import { CampusTourScheduler } from '@/components/CampusTourScheduler';
import { Footer } from '@/components/Footer';
import { AdmissionsChatbot } from '@/components/AdmissionsChatbot';
import { ParentErpModal } from '@/components/ParentErpModal';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { useToast } from '@/context/ToastContext';
import { AGA_DATA } from '@/data/academyData';
import { Eye, Shield, Briefcase, ArrowRight, Award, Sparkles } from 'lucide-react';

export default function Home() {
  const { showToast } = useToast();
  const [currentView, setCurrentView] = useState('home');
  const [erpModalOpen, setErpModalOpen] = useState(false);
  const [enquiryGrade, setEnquiryGrade] = useState('');
  const [preferredCampus, setPreferredCampus] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validViews = [
        'home',
        'about',
        'academics',
        'admissions',
        'gallery',
        'disclosure',
        'careers',
        'contact',
      ];
      if (validViews.includes(hash)) {
        setCurrentView(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view) => {
    setCurrentView(view);
    window.location.hash = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyWithGrade = (grade) => {
    setEnquiryGrade(grade);
    const formEl = document.getElementById('admission-form-card');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyToCampus = (campusValue, eventTitle) => {
    setPreferredCampus(campusValue);
    setCurrentView('admissions');
    window.location.hash = 'admissions';
    showToast(
      eventTitle
        ? `Selected ${campusValue} for "${eventTitle}". Complete the enquiry form below.`
        : `Selected "${campusValue}" in the Admission Enquiry Form!`,
      'info'
    );
    setTimeout(() => {
      const formEl = document.getElementById('admission-form-card');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <>
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenErpModal={() => setErpModalOpen(true)}
      />

      <main className="flex-1">
        {/* ================================================================
            VIEW 1: HOME VIEW
            ================================================================ */}
        {currentView === 'home' && (
          <div>
            <Hero onNavigate={handleNavigate} />
            <MetricsStrip />

            {/* Subtle Highlight Banner for Faculty Recruitment */}
            <section className="bg-navy-900 border-b border-gold-500/30 text-white py-3.5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 font-extrabold text-[11px] uppercase tracking-wider">
                    <Briefcase className="w-3.5 h-3.5" />
                    Faculty Recruitment
                  </span>
                  <span className="text-slate-200 font-medium text-center sm:text-left">
                    Highly Energetic &amp; Well Experienced Faculty Required (Coaching, PGT, TGT, PRT, Mother Teacher &amp; Staff) —{' '}
                    <strong className="text-gold-300">Salary No Bar for Deserving Candidates</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('careers')}
                  className="px-4 py-1.5 rounded-lg bg-gold-500/20 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/50 font-bold text-xs transition-all flex items-center gap-1.5 flex-shrink-0"
                >
                  <span>Explore Careers &amp; Register</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </section>

            {/* Our Campuses & Branches (4 Real Branches) */}
            <CampusBranches onApplyToCampus={handleApplyToCampus} />

            {/* Principal / Director Mr. Surender Singh Leadership Section */}
            <PrincipalWelcome onNavigate={handleNavigate} />

            {/* Comprehensive Academic Wings */}
            <AcademicWings onNavigate={handleNavigate} />

            {/* Live Notice Board & Real 2027 Featured Events (Scholarship Test & Talent Hunt) */}
            <NoticeBoardEvents
              onEnquireEvent={handleApplyToCampus}
              onNavigate={handleNavigate}
            />

            {/* Campus Pillars, Real Student Achievement Spotlight & Real Parent Testimonials */}
            <section className="py-16 lg:py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FacilitiesShowcase onNavigate={handleNavigate} />
                <StudentAchievements onNavigate={handleNavigate} />
                <TestimonialsCarousel />
              </div>
            </section>

            {/* Final CTA Banner */}
            <section className="bg-gradient-to-r from-gold-500 via-gold-600 to-amber-600 text-navy-950 py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-navy-950 text-gold-400 text-xs font-extrabold mb-2">
                    {AGA_DATA.school.uspHindi}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight text-navy-950">
                    {AGA_DATA.school.tagline}
                  </h2>
                  <p className="text-sm text-navy-900 font-medium mt-1">
                    Admissions open across all 4 RMS Campuses for Nursery to Class XII • CBSE Affiliation No. {AGA_DATA.school.affiliationNo}
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-wrap justify-center">
                  <button
                    type="button"
                    onClick={() => handleNavigate('admissions')}
                    className="px-6 py-3 bg-navy-950 hover:bg-navy-900 text-white font-bold rounded-xl text-sm shadow-lg transition-transform transform hover:-translate-y-0.5"
                  >
                    Apply Online Now
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('contact')}
                    className="px-5 py-3 bg-white/85 hover:bg-white text-navy-950 font-bold rounded-xl text-sm transition-colors"
                  >
                    Schedule Campus Visit
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================================================================
            VIEW 2: ABOUT US VIEW
            ================================================================ */}
        {currentView === 'about' && (
          <div>
            <div className="bg-navy-900 text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  Our Philosophy &amp; Vision • CBSE Affiliation No. {AGA_DATA.school.affiliationNo}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold font-heading mt-2">
                  About {AGA_DATA.school.groupName}
                </h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
                  &ldquo;{AGA_DATA.school.tagline}&rdquo; — Delivering integrated CBSE education and coaching across Rewari (Sec. 4), Sulkha, and Hari Nagar (Dharuhera) under the guidance of Mr. Surender Singh.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <RevealOnScroll variant="fade-up" delay={0}>
                  <div className="h-full p-8 bg-slate-50 rounded-2xl border border-slate-200 card-glow">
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
                  <div className="h-full p-8 bg-slate-50 rounded-2xl border border-slate-200 card-glow">
                    <div className="w-12 h-12 bg-navy-800 text-gold-400 rounded-xl flex items-center justify-center mb-4">
                      <Shield className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-navy-800 font-heading mb-3">Our Integrated Mission</h2>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      Through <strong>{AGA_DATA.school.uspHindi}</strong>, we unite CBSE school instruction (Affiliation No. 530672) with RMS Career Line competitive mentoring, hostel hospitality at Sulkha, and GPS transport on all routes.
                    </p>
                  </div>
                </RevealOnScroll>
              </div>

              <div>
                <RevealOnScroll variant="fade-up">
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-600">The RMS Ethos</span>
                    <h2 className="text-3xl font-extrabold text-navy-800 font-heading mt-2">Our Four Foundational Pillars</h2>
                  </div>
                </RevealOnScroll>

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

              {/* Authentic Leadership Showcase (No Dummy Names) */}
              <div>
                <RevealOnScroll variant="fade-up">
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-600">Leadership &amp; Institutional Highlights</span>
                    <h2 className="text-3xl font-extrabold text-navy-800 font-heading mt-2">
                      Guided by Mr. Surender Singh
                    </h2>
                  </div>
                </RevealOnScroll>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <RevealOnScroll delay={0} variant="fade-up">
                    <div className="h-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm p-6 flex flex-col sm:flex-row items-center gap-6 card-glow">
                      <div className="w-44 h-44 flex-shrink-0 rounded-2xl overflow-hidden bg-navy-950 p-1.5 border-2 border-gold-400">
                        <img
                          src="/images/rms-head-gadkari.jpg"
                          alt="Mr. Surender Singh receiving Bharat Shiksha Ratan Samman from Sh. Nitin Gadkari"
                          className="w-full h-full object-contain rounded-xl"
                        />
                      </div>
                      <div className="space-y-2 text-center sm:text-left">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gold-100 text-gold-800 text-[11px] font-bold">
                          <Award className="w-3.5 h-3.5" />
                          Bharat Shiksha Ratan Samman
                        </span>
                        <h3 className="text-xl font-extrabold text-navy-800 font-heading">Mr. Surender Singh</h3>
                        <p className="text-xs font-bold text-gold-600">Principal / Director, RMS Group of Schools</p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Honoured by Sh. Nitin Gadkari (Hon&apos;ble Union Minister, Govt. of India) for leadership in value-based K-12 education across Haryana.
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>

                  <RevealOnScroll delay={90} variant="fade-up">
                    <div className="h-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm p-6 flex flex-col sm:flex-row items-center gap-6 card-glow">
                      <div className="w-44 h-44 flex-shrink-0 rounded-2xl overflow-hidden bg-navy-950 p-1.5 border-2 border-gold-400">
                        <img
                          src="/images/rms-campus-collage.jpg"
                          alt="RMS Public School Campus Activities and Single Fee Program"
                          className="w-full h-full object-contain rounded-xl"
                        />
                      </div>
                      <div className="space-y-2 text-center sm:text-left">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-navy-100 text-navy-800 text-[11px] font-bold">
                          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                          CBSE Affiliation No. 530672
                        </span>
                        <h3 className="text-xl font-extrabold text-navy-800 font-heading">
                          4 Campuses, One Vision
                        </h3>
                        <p className="text-xs font-bold text-gold-600">{AGA_DATA.school.uspHindi}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Serving students from Nursery to XII across RMS World School (Sulkha), RMS Public School (Dharuhera), RMS Little Blossom &amp; RMS Career Line Coaching (Sec. 4, Rewari).
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            VIEW 3: ACADEMICS VIEW
            ================================================================ */}
        {currentView === 'academics' && (
          <div>
            <div className="bg-navy-900 text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  CBSE Affiliation No. {AGA_DATA.school.affiliationNo} • {AGA_DATA.school.uspHindi}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold font-heading mt-2">Academic Excellence</h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
                  {AGA_DATA.school.tagline} Combining strong CBSE Board preparation (Nursery to XII) with dedicated RMS Career Line competitive coaching in one unified fee.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
              <div>
                <RevealOnScroll variant="fade-up">
                  <div className="text-center max-w-2xl mx-auto mb-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-600">Class XI &amp; XII All Streams</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading mt-2">Senior Secondary Subject Choices</h2>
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
                        onClick={() => handleNavigate('admissions')}
                        className="mt-6 w-full py-2 bg-navy-50 text-navy-800 hover:bg-gold-500 hover:text-navy-950 rounded-lg text-xs font-bold transition-colors"
                      >
                        Enquire for Grade XI Science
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
                        onClick={() => handleNavigate('admissions')}
                        className="mt-6 w-full py-2 bg-gold-50 text-navy-800 hover:bg-gold-500 hover:text-navy-950 rounded-lg text-xs font-bold transition-colors"
                      >
                        Enquire for Grade XI Commerce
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
                        onClick={() => handleNavigate('admissions')}
                        className="mt-6 w-full py-2 bg-slate-100 text-navy-800 hover:bg-gold-500 hover:text-navy-950 rounded-lg text-xs font-bold transition-colors"
                      >
                        Enquire for Grade XI Humanities
                      </button>
                    </div>
                  </RevealOnScroll>
                </div>
              </div>

              <RevealOnScroll variant="fade-up">
                <div className="bg-navy-950 text-white rounded-3xl p-8 sm:p-12 border border-gold-500/20">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-gold-400">Integrated Learning Advantage</span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold font-heading mt-2">
                        {AGA_DATA.school.uspHindi}
                      </h2>
                      <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                        RMS Group eliminates separate evening coaching hassles by uniting NCERT CBSE Board mastery and RMS Career Line Coaching inside regular academic hours—supported by hostel facilities at Sulkha and GPS buses across all routes.
                      </p>
                      <div className="grid grid-cols-2 gap-4 mt-6 text-xs">
                        <div className="p-3 bg-navy-900 rounded-lg border border-navy-800">
                          <span className="text-gold-400 font-bold block">Single Fee Structure</span>
                          <span className="text-slate-400">School + Competitive Coaching combined</span>
                        </div>
                        <div className="p-3 bg-navy-900 rounded-lg border border-navy-800">
                          <span className="text-gold-400 font-bold block">Hostel &amp; GPS Transport</span>
                          <span className="text-slate-400">Day &amp; Residential flexibility</span>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 border border-gold-400/50">
                      <img
                        src="/images/rms-campus-collage.jpg"
                        alt="RMS Public School Campus Activities and Integrated Single Fee Program"
                        className="w-full h-72 object-contain rounded-xl"
                      />
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        )}

        {/* ================================================================
            VIEW 4: ADMISSIONS VIEW
            ================================================================ */}
        {currentView === 'admissions' && (
          <div>
            <div className="bg-navy-900 text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500 text-navy-950 text-xs font-extrabold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{AGA_DATA.school.uspHindi} • {AGA_DATA.school.uspEnglish}</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold font-heading">Admissions &amp; Fee Transparency</h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
                  Admissions open for Nursery to Class XII across all 4 RMS Campuses. Up to 100% Fee Concession via Admission-cum-Scholarship Test on Sunday, 10 Jan 2027.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
              <div>
                <RevealOnScroll variant="fade-up">
                  <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-600">Roadmap to Enrolment</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading mt-1">4-Step Admission Process</h2>
                  </div>
                </RevealOnScroll>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { step: '1', title: 'Select Your Campus', desc: 'Choose among RMS Little Blossom (Sec 4), RMS Public School (Dharuhera), RMS World School (Sulkha), or RMS Career Line.', isGold: false },
                    { step: '2', title: 'Scholarship Test / Interaction', desc: 'Appear for the 10 Jan 2027 Scholarship Test (up to 100% fee concession) or campus interaction.', isGold: false },
                    { step: '3', title: 'Document Verification', desc: "Submit birth certificate, previous school report cards, Transfer Certificate (TC), and residence details.", isGold: false },
                    { step: '4', title: 'Single Fee Enrolment', desc: 'Confirm admission under the School + Coaching single fee structure with optional hostel or GPS bus.', isGold: true },
                  ].map((s, idx) => (
                    <RevealOnScroll key={s.step} delay={idx * 75} variant="fade-up">
                      <div className="h-full p-6 bg-slate-50 rounded-2xl border border-slate-200 card-glow">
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

              <CampusBranches onApplyToCampus={handleApplyToCampus} />

              <FeeEstimator onApplyWithGrade={handleApplyWithGrade} />

              <AdmissionEnquiryForm
                initialGrade={enquiryGrade}
                initialCampus={preferredCampus}
              />
            </div>
          </div>
        )}

        {/* ================================================================
            VIEW 5: CAMPUS & GALLERY VIEW
            ================================================================ */}
        {currentView === 'gallery' && (
          <div>
            <div className="bg-navy-900 text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-400">Events, Honours &amp; Campus Life</span>
                <h1 className="text-3xl sm:text-5xl font-extrabold font-heading mt-2">Campus &amp; Events Gallery</h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
                  Browse our real 2027 events, Bal Bhawan student achievements, Bharat Shiksha Ratan honour, and classroom celebrations across RMS Group.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <CampusGallery />
            </div>
          </div>
        )}

        {/* ================================================================
            VIEW 6: MANDATORY DISCLOSURE VIEW
            ================================================================ */}
        {currentView === 'disclosure' && (
          <div>
            <div className="bg-navy-900 text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-gold-400 uppercase tracking-wider">
                  <span>Regulatory Compliance</span>
                  <span>•</span>
                  <span>CBSE Affiliation No. {AGA_DATA.school.affiliationNo}</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-extrabold font-heading mt-2">Mandatory Public Disclosure</h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
                  Public disclosure of institutional affiliation (No. {AGA_DATA.school.affiliationNo}), leadership under Mr. Surender Singh, and statutory safety certificates.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <MandatoryDisclosure />
            </div>
          </div>
        )}

        {/* ================================================================
            VIEW 7: CAREERS / FACULTY RECRUITMENT VIEW
            ================================================================ */}
        {currentView === 'careers' && (
          <div>
            <div className="bg-navy-900 text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  RMS Group Faculty Recruitment • CBSE Norms
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold font-heading mt-2">
                  Careers &amp; Faculty Recruitment
                </h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
                  Salary No Bar for Deserving Candidates | Qualification as per CBSE Norms. Pre-register online or call +91 9728035202 / +91 7988720175.
                </p>
              </div>
            </div>

            <CareersRecruitment />
          </div>
        )}

        {/* ================================================================
            VIEW 8: CONTACT VIEW
            ================================================================ */}
        {currentView === 'contact' && (
          <div>
            <div className="bg-navy-900 text-white py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-400">Rewari • Sulkha • Dharuhera</span>
                <h1 className="text-3xl sm:text-5xl font-extrabold font-heading mt-2">Connect With Us</h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3">
                  Schedule a visit to our Sulkha Hostel campus, Dharuhera CBSE campus, or Sector 4 Rewari branches. Helpline: +91 9728035202 / +91 7988720175.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <CampusTourScheduler />
            </div>
          </div>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenErpModal={() => setErpModalOpen(true)}
      />

      <AdmissionsChatbot />

      <ScrollToTopButton />

      <ParentErpModal
        isOpen={erpModalOpen}
        onClose={() => setErpModalOpen(false)}
      />
    </>
  );
}
