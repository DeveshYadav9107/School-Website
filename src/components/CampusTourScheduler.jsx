'use client';

import React, { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { AGA_DATA } from '@/data/academyData';
import { MapPin, Phone, Mail, Navigation, Bus } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

export function CampusTourScheduler() {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('Morning Slot: 09:30 AM - 10:30 AM');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !date || !slot) {
      showToast('Please provide all details to schedule your campus tour.', 'error');
      return;
    }

    setName('');
    setPhone('');
    setDate('');
    setNotes('');
    showToast(`Campus Visit confirmed for ${name} on ${date} (${slot})! Our team will call you at ${phone}.`, 'success');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5 space-y-6">
        <RevealOnScroll variant="fade-up">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 card-glow">
            <h2 className="text-lg font-bold text-navy-800 font-heading">RMS Campuses &amp; Helpline</h2>

            <div className="space-y-3 text-xs text-slate-700">
              {AGA_DATA.campuses.map((c) => (
                <div key={c.id} className="flex items-start gap-2.5 pb-2 border-b border-slate-200/80 last:border-0 last:pb-0">
                  <MapPin className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-navy-900">{c.name}</p>
                    <p className="text-slate-600">{c.location}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-600" />
                <span>
                  <strong>Primary Helpline:</strong>{' '}
                  <a href="tel:+919728035202" className="text-navy-800 font-bold hover:text-gold-600">
                    {AGA_DATA.school.phone}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-600" />
                <span>
                  <strong>Admissions &amp; Coaching:</strong>{' '}
                  <a href="tel:+917988720175" className="text-navy-800 font-bold hover:text-gold-600">
                    {AGA_DATA.school.phoneAlt}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Bus className="w-4 h-4 text-gold-600" />
                <span className="font-semibold text-emerald-700">{AGA_DATA.school.transportHighlight}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-600" />
                <span><strong>Email:</strong> {AGA_DATA.school.email}</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll variant="fade-up" delay={100}>
          <div className="p-4 bg-navy-950 text-white rounded-2xl border border-navy-800 card-glow">
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-gold-400">Highway &amp; GPS Transport Corridor</span>
              <span className="px-2 py-0.5 rounded bg-emerald-900 text-emerald-300 text-[10px]">Open Mon–Sat</span>
            </div>
            <div className="h-44 bg-navy-900 rounded-xl relative overflow-hidden border border-navy-800 flex items-center justify-center text-center p-4">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-full bg-gold-500 text-navy-950 mx-auto flex items-center justify-center font-bold mb-1 shadow-lg animate-bounce">
                  <Navigation className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-white">Rewari • Sulkha • Dharuhera</p>
                <p className="text-[11px] text-slate-400">{AGA_DATA.school.address}</p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <div className="lg:col-span-7">
        <RevealOnScroll variant="fade-up" delay={120}>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm card-glow">
            <h2 className="text-xl font-bold text-navy-800 font-heading mb-2">Book an In-Person Campus Visit</h2>
            <p className="text-xs text-slate-600 mb-6">
              Visit any of our 4 branches (Rewari Sec. 4, Sulkha Hostel Campus, or Dharuhera) and speak with our admissions desk directly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Parent Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-navy-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-navy-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-navy-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Time Slot *</label>
                  <select
                    required
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-navy-800 focus:outline-none"
                  >
                    <option value="Morning Slot: 09:30 AM - 10:30 AM">Morning Slot: 09:30 AM - 10:30 AM</option>
                    <option value="Mid-Day Slot: 11:30 AM - 12:30 PM">Mid-Day Slot: 11:30 AM - 12:30 PM</option>
                    <option value="Afternoon Slot: 02:00 PM - 03:00 PM">Afternoon Slot: 02:00 PM - 03:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Campus &amp; Questions (Hostel / Scholarship Test / Bus Route)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Visiting RMS World School, Sulkha for Grade XI Hostel & integrated Career Line Coaching enquiry"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-navy-800 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-navy-800 hover:bg-gold-500 hover:text-navy-950 text-white font-bold rounded-lg text-xs transition-colors shadow"
              >
                Confirm Campus Tour Appointment
              </button>
            </form>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
}
