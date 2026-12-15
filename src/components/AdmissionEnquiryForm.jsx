'use client';

import React, { useState, useEffect } from 'react';
import { useToast } from '@/context/ToastContext';
import { AGA_DATA } from '@/data/academyData';
import { Check, Printer, Sparkles } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

export function AdmissionEnquiryForm({ initialGrade = '', initialCampus = '' }) {
  const { showToast } = useToast();
  const [studentName, setStudentName] = useState('');
  const [dob, setDob] = useState('');
  const [campus, setCampus] = useState(initialCampus || AGA_DATA.campuses[2].selectValue);
  const [grade, setGrade] = useState(initialGrade || '');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState('');
  const [comments, setComments] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (initialGrade) setGrade(initialGrade);
  }, [initialGrade]);

  useEffect(() => {
    if (initialCampus) setCampus(initialCampus);
  }, [initialCampus]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!studentName || !dob || !campus || !grade || !parentName || !mobile || !email) {
      showToast('Please fill all mandatory fields marked with an asterisk (*).', 'error');
      return;
    }

    const cleanMobile = mobile.replace(/[^0-9]/g, '').slice(-10);
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(cleanMobile)) {
      showToast('Please enter a valid 10-digit Indian mobile number.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const ref = `RMS-2027-${randomNum}`;
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const gradeLabels = {
      nursery: 'Foundational: Nursery / LKG / UKG',
      primary: 'Preparatory / Primary (Grades I to V)',
      middle: 'Middle School (Grades VI to VIII)',
      secondary: 'Secondary (Grades IX & X)',
      senior_science: 'Grade XI - Science Stream',
      senior_commerce_hum: 'Grade XI - Commerce / Humanities',
    };

    setConfirmation({
      refNumber: ref,
      studentName,
      dob,
      campus,
      grade: gradeLabels[grade] || grade,
      parentName,
      mobile: '+91 ' + cleanMobile,
      email,
      submissionDate: dateStr,
    });

    setStudentName('');
    setDob('');
    setParentName('');
    setMobile('');
    setEmail('');
    setArea('');
    setComments('');

    showToast(`Application submitted successfully for ${campus}! Ref: ${ref}`, 'success');
  };

  return (
    <RevealOnScroll variant="fade-up">
      <div id="admission-form-card" className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200 shadow-sm card-glow">
        <div className="max-w-2xl mx-auto text-center mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500 text-navy-950 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{AGA_DATA.school.uspHindi} • Admissions Open 2027-28</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-800 font-heading mt-1">
            Online Admission &amp; Event Enquiry Form
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Select your preferred RMS campus below to receive an instant Application Reference ID. {AGA_DATA.school.transportHighlight}.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Select Preferred Campus *</label>
              <select
                required
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-navy-200 bg-navy-50/40 text-sm font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
              >
                <option value="">-- Choose Preferred RMS Branch --</option>
                {AGA_DATA.campuses.map((c) => (
                  <option key={c.id} value={c.selectValue}>
                    {c.selectValue} ({c.highlightBadge})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Student Full Name *</label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Mudit Yadav"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Date of Birth *</label>
              <input
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Grade Applying For *</label>
              <select
                required
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
              >
                <option value="">Select Grade</option>
                <option value="nursery">Foundational: Nursery / LKG / UKG</option>
                <option value="primary">Grades I to V</option>
                <option value="middle">Grades VI to VIII</option>
                <option value="secondary">Grades IX &amp; X (School + Coaching)</option>
                <option value="senior_science">Grade XI - Science Stream (School + Coaching)</option>
                <option value="senior_commerce_hum">Grade XI - Commerce / Humanities</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Parent / Guardian Full Name *</label>
              <input
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="e.g. Rajesh Kumar"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Parent Mobile Number (10 digits) *</label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-500">+91</span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="9728035202"
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Parent Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Residential Area / Village / Sector (Rewari / Dharuhera / Sulkha)</label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Sector 4, Rewari or Hari Nagar, Dharuhera"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Enquiry Type (Admission / 10 Jan Scholarship Test / 03 Jan Talent Hunt / Hostel)</label>
              <textarea
                rows={3}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Mention if interested in Admission-cum-Scholarship Test 2027, Talent Hunt Program, Hostel facility, or GPS transport route..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-800 transition-all"
              />
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              type="submit"
              className="px-10 py-3.5 bg-navy-800 hover:bg-gold-500 hover:text-navy-950 text-white font-bold rounded-xl text-sm transition-all duration-200 shadow-md transform hover:-translate-y-0.5"
            >
              Submit Online Admission Enquiry
            </button>
            <p className="text-[11px] text-slate-500 mt-2">
              Direct Admissions Helpline: <a href="tel:+919728035202" className="font-bold text-navy-800">+91 9728035202</a> | <a href="tel:+917988720175" className="font-bold text-navy-800">+91 7988720175</a>
            </p>
          </div>
        </form>

        {confirmation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
              <div className="p-6 text-center border-b border-slate-100 bg-emerald-50/50">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-navy-800 font-heading">Application Received Successfully!</h3>
                <p className="text-xs text-slate-500 mt-1">Thank you for choosing RMS Group of Institutions.</p>
              </div>

              <div className="p-6 space-y-4 text-xs overflow-y-auto flex-1 printable-area">
                <div className="p-4 bg-navy-950 text-white rounded-xl text-center space-y-1">
                  <span className="text-[10px] uppercase font-bold text-gold-400 tracking-wider">Application Reference Number</span>
                  <div className="text-2xl font-extrabold font-mono text-gold-300 tracking-wider">{confirmation.refNumber}</div>
                  <span className="text-[10px] text-slate-400">{AGA_DATA.school.uspHindi} • Affiliation No. {AGA_DATA.school.affiliationNo}</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex justify-between gap-2"><span className="text-slate-500">Selected Campus:</span><span className="font-bold text-navy-800 text-right">{confirmation.campus}</span></div>
                  <div className="flex justify-between gap-2"><span className="text-slate-500">Student Name:</span><span className="font-bold text-slate-800">{confirmation.studentName}</span></div>
                  <div className="flex justify-between gap-2"><span className="text-slate-500">Grade Applied:</span><span className="font-bold text-slate-800">{confirmation.grade}</span></div>
                  <div className="flex justify-between gap-2"><span className="text-slate-500">Parent Name:</span><span className="font-bold text-slate-800">{confirmation.parentName}</span></div>
                  <div className="flex justify-between gap-2"><span className="text-slate-500">Mobile:</span><span className="font-bold text-slate-800">{confirmation.mobile}</span></div>
                  <div className="flex justify-between gap-2"><span className="text-slate-500">Email:</span><span className="font-bold text-slate-800">{confirmation.email}</span></div>
                  <div className="flex justify-between gap-2"><span className="text-slate-500">Submission Date:</span><span className="font-bold text-slate-800">{confirmation.submissionDate}</span></div>
                </div>

                <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 text-[11px] leading-relaxed">
                  <strong>Next Steps:</strong> Our Admissions Coordinator will contact you shortly. For immediate assistance call <strong>+91 9728035202</strong> / <strong>+91 7988720175</strong>.
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Print Slip
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="px-4 py-2 bg-navy-800 text-white hover:bg-navy-700 font-semibold rounded-lg text-xs transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </RevealOnScroll>
  );
}
