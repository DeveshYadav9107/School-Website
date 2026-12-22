'use client';

import React, { useState } from 'react';
import { AGA_DATA, formatINR } from '@/data/academyData';
import { RevealOnScroll } from './RevealOnScroll';
import { MapPin, Info } from 'lucide-react';

export function FeeEstimator({ onVisitCampus }) {
  const [selectedGrade, setSelectedGrade] = useState('primary');
  const [selectedTransport, setSelectedTransport] = useState('zone1');
  const [mealSelected, setMealSelected] = useState(false);
  const [sportsSelected, setSportsSelected] = useState(false);

  const gradeData = AGA_DATA.feeSchedule.grades[selectedGrade] || AGA_DATA.feeSchedule.grades.primary;
  const transportData = AGA_DATA.feeSchedule.transport[selectedTransport] || { fee: 0 };

  const tuition = gradeData.tuition;
  const development = gradeData.development;
  const activity = gradeData.activity;
  const transportFee = transportData.fee;
  const mealFee = mealSelected ? AGA_DATA.feeSchedule.addons.meals.fee : 0;
  const sportsFee = sportsSelected ? AGA_DATA.feeSchedule.addons.sportsAcademy.fee : 0;
  const addonsTotal = mealFee + sportsFee;

  const totalAnnual = tuition + development + activity + transportFee + addonsTotal;
  const quarterly = Math.round(totalAnnual / 4);

  return (
    <RevealOnScroll variant="fade-up">
      <div className="bg-gradient-to-br from-navy-900 to-navy-950 text-white rounded-3xl p-6 sm:p-10 border border-navy-700 shadow-2xl">
        <div className="max-w-3xl mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
            Informational Fee &amp; Transport Reference
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white mt-1">
            Indicative Fee &amp; Single-Fee Coaching Structure (2027-28)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Explore approximate annual &amp; quarterly fee breakdowns under <strong>&ldquo;{AGA_DATA.school.uspHindi}&rdquo;</strong>. Final admission formalities &amp; scholarship concessions (up to 100%) are completed at our campus offices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5 bg-navy-800/80 p-6 rounded-2xl border border-navy-700">
            <div>
              <label className="block text-xs font-bold text-slate-200 mb-2">Check Indicative Wing Level</label>
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="w-full bg-navy-950 border border-navy-600 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 transition-colors"
              >
                <option value="nursery">Foundational: Nursery, LKG &amp; UKG</option>
                <option value="primary">Preparatory / Primary: Grades I to V</option>
                <option value="middle">Middle School: Grades VI to VIII</option>
                <option value="secondary">Secondary Wing: Grades IX &amp; X (Integrated Coaching Included)</option>
                <option value="senior_science">Senior Secondary: Class XI-XII (Science School + Coaching)</option>
                <option value="senior_commerce_hum">Senior Secondary: Class XI-XII (Commerce / Humanities)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-200 mb-2">GPS Bus Transport Zone Reference</label>
              <select
                value={selectedTransport}
                onChange={(e) => setSelectedTransport(e.target.value)}
                className="w-full bg-navy-950 border border-navy-600 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400 transition-colors"
              >
                <option value="none">No School Transport (Self Drop &amp; Pickup)</option>
                <option value="zone1">Zone 1 (0 to 8 km) - Sulkha / Sec 4 Rewari / Nearby (₹ 28,000/yr)</option>
                <option value="zone2">Zone 2 (8 to 15 km) - Rewari City / Dharuhera / Shahjahanpur (₹ 38,000/yr)</option>
                <option value="zone3">Zone 3 (15 to 25 km) - Bawal / Neemrana / NH-48 Belt (₹ 48,000/yr)</option>
              </select>
            </div>

            <div className="pt-2 border-t border-navy-700 space-y-3">
              <span className="block text-xs font-bold text-gold-400">Optional Campus Programs</span>

              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={mealSelected}
                  onChange={(e) => setMealSelected(e.target.checked)}
                  className="w-4 h-4 rounded text-gold-500 focus:ring-gold-400 bg-navy-950 border-navy-600"
                />
                <span className="text-xs text-slate-300">Campus Nutrition / Mid-Day Meal Plan (+₹ 32,000 / year)</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={sportsSelected}
                  onChange={(e) => setSportsSelected(e.target.checked)}
                  className="w-4 h-4 rounded text-gold-500 focus:ring-gold-400 bg-navy-950 border-navy-600"
                />
                <span className="text-xs text-slate-300">Evening Academic Mentorship / Hostel Activity Support (+₹ 24,000 / year)</span>
              </label>
            </div>

            <div className="p-3 rounded-xl bg-navy-950/70 border border-navy-700 text-[11px] text-slate-300 flex items-start gap-2">
              <Info className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
              <span>
                Note: This schedule is an informational guide only. Please visit our campus office (Mon–Sat, 8:30 AM – 2:30 PM) for official fee circulars, sibling discounts &amp; scholarship eligibility.
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-navy-950 p-6 rounded-2xl border border-gold-400/40 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white font-heading pb-3 border-b border-navy-800 flex items-center justify-between">
              <span>Indicative Breakdown</span>
              <span className="text-xs text-gold-400 font-mono">INR (₹)</span>
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Annual School + Coaching Tuition:</span>
                <span className="font-bold text-white font-mono">{formatINR(tuition)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Academic &amp; Lab Support:</span>
                <span className="font-bold text-white font-mono">{formatINR(development)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Co-Curricular &amp; Activity Fee:</span>
                <span className="font-bold text-white font-mono">{formatINR(activity)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>GPS Bus Transport (All Routes):</span>
                <span className="font-bold text-white font-mono">{formatINR(transportFee)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Optional Campus Programs:</span>
                <span className="font-bold text-white font-mono">{formatINR(addonsTotal)}</span>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-navy-800 space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs uppercase font-bold text-slate-400">Estimated Annual Total:</span>
                <span className="text-2xl font-extrabold text-gold-400 font-mono">{formatINR(totalAnnual)}</span>
              </div>
              <div className="flex justify-between items-baseline text-xs text-slate-400">
                <span>Approx. Quarterly Schedule (x 4):</span>
                <span className="font-bold text-emerald-400 font-mono text-sm">{formatINR(quarterly)} / qtr</span>
              </div>
              <div className="flex justify-between items-baseline text-[11px] text-slate-400 pt-1">
                <span>One-time Admission Fee (New Admission):</span>
                <span className="font-mono text-slate-200">{formatINR(gradeData.admissionOneTime)}</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onVisitCampus && onVisitCampus('world-school')}
                className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-navy-950 font-bold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1.5"
              >
                <MapPin className="w-4 h-4" />
                <span>Visit School Office for Admission</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  );
}
