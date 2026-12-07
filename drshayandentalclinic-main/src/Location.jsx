import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  TbMapPin, TbPhone, TbClock, TbBrandWhatsapp, TbSparkles, TbExternalLink,
  TbBrandInstagram, TbBrandFacebook, TbUser, TbCheck, TbCalendarPlus, TbCalendar,
  TbArrowRight, TbX, TbStethoscope, TbMessage2, TbAlertCircle,
} from 'react-icons/tb';

/* =========================================================
   CONFIG
   ========================================================= */
// Theme: white + #0477c7
const NAVY = '#02406d';
const NAVY_DEEP = '#022c4c';
const TEAL = '#0477c7';
const TEAL_LIGHT = '#38a8ee';
const MINT = '#e8f3fb';
const ease = [0.22, 1, 0.36, 1];

const WHATSAPP_NUMBER = '923702001571'; // booking WhatsApp (Book Consultation wala)
const WHATSAPP_DISPLAY = '0370-2001571';
const CALL_NUMBER = '03432968466';
const CALL_DISPLAY = '0343-2968466';
const waLink = (t = '') => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t)}`;

const DENTISTS = [
  { id: 'shayan', name: 'Dr. Shayan Ahmed', role: 'Consultant Orthodontist' },
  { id: 'any', name: 'Any Available Dentist', role: 'First available slot' },
];
const SERVICES = [
  'Consultation', 'Orthodontics / Braces', 'Clear Aligners', 'Root Canal Treatment',
  'Crowns & Bridges', 'Scaling & Polishing', 'Dental Implants', 'Zirconia Crowns',
  'Extraction', 'Surgical Extractions', 'Paediatric Dentistry', 'C-Implants',
];
const fmtTime = (m) => {
  const h = Math.floor(m / 60), mm = m % 60;
  return `${h % 12 || 12}:${mm < 10 ? '0' + mm : mm} ${h >= 12 ? 'PM' : 'AM'}`;
};
const TIME_SLOTS = Array.from({ length: 24 }, (_, i) => 600 + i * 30).map((m) => ({ minutes: m, label: fmtTime(m) }));
const SLOT_GROUPS = [
  { label: 'Morning', from: 600, to: 719 },
  { label: 'Afternoon', from: 720, to: 1019 },
  { label: 'Evening', from: 1020, to: 1300 },
];

const locations = [
  {
    id: 'dsdw-orangi', name: 'DSDW Dental Clinic', area: 'Orangi Town',
    address: '14/A 1st Floor, LS-38, Near Meezan Bank, Sector 14, Orangi Town, Karachi, 75800',
    q: '14/A 1st Floor, LS-38, Near Meezan Bank, Sector 14, Orangi Town, Karachi, 75800',
    image: '/dsdw.jpg',
  },
  {
    id: 'khans-north-nazimabad', name: "Khan's Dental & ENT Practice", area: 'North Nazimabad (Block M)',
    address: 'Shop # A1-2, Block M, North Nazimabad Town, Karachi, 74700, Pakistan',
    q: 'Shop # A1-2, Block M, North Nazimabad Town, Karachi, 74700',
    image: '/khanlogo.jpg',
  },
  {
    id: 'altamash-baldia', name: 'The Altamash Dental Clinic', area: 'Baldia (Shah Faisal Colony)',
    address: 'WX8C+H5Q, Shah Faisal Colony, Baldia, Karachi',
    q: 'WX8C+H5Q, Shah Faisal Colony, Baldia, Karachi',
    image: '/altamash.png',
  },
  {
    id: 'face-art-north-nazimabad', name: 'Face Art Dental & Aesthetic Clinic', area: 'North Nazimabad (Block N)',
    address: 'Shop No. 1, Plot, Block N, North Nazimabad Town, Karachi, 74600',
    q: 'Shop No. 1, Plot, Block N, North Nazimabad Town, Karachi, 74600',
    image: '/faceart.jpg',
  },
  {
    id: 'hamza-baldia', name: 'Hamza Dental Clinic Care', area: 'Baldia Town (Sector 5-J)',
    address: 'Plot 741, Street 32, Sector 5-J, Sector 5, Baldia Town, Karachi, Pakistan',
    q: 'Plot 741, Street 32, Sector 5-J, Sector 5, Baldia Town, Karachi',
    image: '/hamza.png',
  },
].map((l) => ({
  ...l,
  mapUrl: `https://maps.google.com/maps?q=${encodeURIComponent(l.q)}`,
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(l.q)}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
}));

/* Kahin se bhi modal kholne ke liye:
   openBooking({ clinic: 'Name', service: 'Consultation', dentist: 'shayan' }) */
export const openBooking = (detail = {}) =>
  window.dispatchEvent(new CustomEvent('open-booking', { detail }));

/* =========================================================
   BOOKING MODAL (Book Consultation wala, white & blue theme)
   ========================================================= */
const emptyForm = { name: '', phone: '', dentist: 'shayan', date: '', time: '', service: '', message: '' };
const pad = (n) => String(n).padStart(2, '0');
const toYMD = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYMD = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

const inputBase =
  'w-full rounded-xl border bg-slate-50/80 pl-10 pr-3 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-[#0477c7] focus:ring-4 focus:ring-[#0477c7]/15';

function Field({ label, icon: Icon, error, optional, top, children }) {
  return (
    <div>
      <label className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1.5">
        <span>{label}</span>
        {optional && <span className="text-[10px] font-bold text-slate-400 normal-case tracking-normal">Optional</span>}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            className={`absolute left-3 w-5 h-5 pointer-events-none z-10 ${top ? 'top-3' : 'top-1/2 -translate-y-1/2'}`}
            style={{ color: TEAL }}
          />
        )}
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1 text-[11px] font-bold text-rose-500 mt-1.5"
          >
            <TbAlertCircle className="w-3.5 h-3.5" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function BookingModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState('form'); // form | sending | done
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [clinic, setClinic] = useState('');
  const [waUrl, setWaUrl] = useState('');

  useEffect(() => {
    const handler = (e) => {
      const d = e.detail || {};
      setForm({ ...emptyForm, service: d.service || '', dentist: d.dentist || 'shayan' });
      setClinic(d.clinic || '');
      setErrors({});
      setStep('form');
      setOpen(true);
    };
    window.addEventListener('open-booking', handler);
    return () => window.removeEventListener('open-booking', handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    if (step !== 'sending') return;
    const t = setTimeout(() => setStep('done'), 1700);
    return () => clearTimeout(t);
  }, [step]);

  const todayStr = toYMD(new Date());
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const slotDisabled = (m) => form.date === todayStr && m <= nowMin;

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const onDateChange = (value) => {
    setForm((f) => {
      const slot = TIME_SLOTS.find((s) => s.label === f.time);
      const clearTime = slot && value === todayStr && slot.minutes <= nowMin;
      return { ...f, date: value, time: clearTime ? '' : f.time };
    });
    if (errors.date) setErrors((e) => ({ ...e, date: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter the patient name';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a valid phone number';
    if (!form.date) e.date = 'Please select a date';
    else if (form.date < todayStr) e.date = 'Date cannot be in the past';
    else if (parseYMD(form.date).getDay() === 5) e.date = 'Clinic is closed on Fridays';
    if (!form.time) e.time = 'Please select a time slot';
    if (!form.service) e.service = 'Please select a service';
    return e;
  };

  const dentistName = DENTISTS.find((d) => d.id === form.dentist)?.name || '';
  const prettyDate = form.date
    ? parseYMD(form.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
    : '';

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const lines = [
      '*New Appointment Request*', '',
      `Patient: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Dentist: ${dentistName}`,
      `Service: ${form.service}`,
      `Date: ${prettyDate}`,
      `Time: ${form.time}`,
    ];
    if (clinic) lines.push(`Preferred Clinic: ${clinic}`);
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);
    lines.push('', 'Please confirm my appointment. Thank you!');
    const url = waLink(lines.join('\n'));
    setWaUrl(url);
    window.open(url, '_blank', 'noopener');
    setStep('sending');
  };

  const steps = [
    { n: '01', t: 'Fill the form', d: 'Choose your service, date and time.' },
    { n: '02', t: 'Send on WhatsApp', d: 'Your request opens in WhatsApp.' },
    { n: '03', t: 'Get confirmation', d: 'Our team confirms your slot.' },
  ];

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 font-sans"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-0 bg-[#02263f]/75 backdrop-blur-md" onClick={() => setOpen(false)} />

          <motion.div
            role="dialog" aria-modal="true" aria-label="Book a consultation"
            initial={{ opacity: 0, y: 60, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }} transition={{ duration: 0.45, ease }}
            className="relative w-full max-w-4xl max-h-[94vh] sm:max-h-[90vh] rounded-t-3xl sm:rounded-3xl overflow-hidden bg-white shadow-2xl shadow-black/40 flex flex-col md:flex-row"
          >
            <motion.button
              whileHover={{ rotate: 90, scale: 1.08 }} whileTap={{ scale: 0.9 }}
              onClick={() => setOpen(false)} aria-label="Close"
              className="absolute top-3 right-3 z-30 grid place-items-center w-9 h-9 rounded-full bg-white/90 md:bg-slate-100 text-slate-700 shadow"
            >
              <TbX className="w-5 h-5" />
            </motion.button>

            {/* LEFT PANEL */}
            <div
              className="relative md:w-[36%] shrink-0 text-white overflow-hidden p-5 md:p-8"
              style={{ background: `linear-gradient(160deg, ${NAVY_DEEP} 0%, ${NAVY} 50%, ${TEAL} 140%)` }}
            >
              <motion.div
                className="absolute -top-16 -left-16 w-56 h-56 rounded-full blur-3xl bg-sky-300/30"
                animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div
                className="absolute inset-0 opacity-50"
                style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)', backgroundSize: '22px 22px' }}
              />
              <div className="relative z-10 h-full flex flex-col">
                <div className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/25 text-[10px] font-black uppercase tracking-wider">
                  <TbSparkles className="w-3.5 h-3.5" /> Online Booking
                </div>
                <h3 className="mt-3 md:mt-5 text-xl md:text-3xl font-black leading-tight tracking-tight pr-10 md:pr-0">
                  Book your consultation
                </h3>
                <p className="hidden md:block mt-2 text-xs text-slate-200 font-medium leading-relaxed">
                  Fill in your details and send them straight to our team on WhatsApp.
                </p>
                <ol className="hidden md:block mt-7 space-y-5 relative">
                  <span className="absolute left-[15px] top-4 bottom-4 w-px bg-white/25" />
                  {steps.map((s, i) => (
                    <motion.li
                      key={s.n} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.12, duration: 0.5, ease }} className="relative flex gap-3"
                    >
                      <span className="grid place-items-center w-8 h-8 rounded-full bg-white text-[10px] font-black shrink-0" style={{ color: NAVY }}>
                        {s.n}
                      </span>
                      <div>
                        <p className="text-sm font-black">{s.t}</p>
                        <p className="text-[11px] text-slate-200 font-medium">{s.d}</p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
                <div className="hidden md:block mt-auto pt-7 space-y-2 text-xs font-bold">
                  <p className="flex items-center gap-2"><TbClock className="w-4 h-4 text-sky-300" /> Sat - Thu · 10 AM - 10 PM</p>
                  <p className="flex items-center gap-2"><TbBrandWhatsapp className="w-4 h-4 text-sky-300" /> {WHATSAPP_DISPLAY}</p>
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                {step === 'form' && (
                  <motion.form
                    key="form" onSubmit={submit} noValidate
                    initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }} className="p-5 sm:p-7 space-y-4"
                  >
                    {clinic && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[11px] font-black">
                        <TbMapPin className="w-3.5 h-3.5" /> {clinic}
                        <button type="button" onClick={() => setClinic('')} className="ml-1 text-sky-600 hover:text-sky-900" aria-label="Remove clinic">
                          <TbX className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Patient Name" icon={TbUser} error={errors.name}>
                        <input type="text" value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="Full name"
                          className={`${inputBase} ${errors.name ? 'border-rose-400' : 'border-slate-200'}`} />
                      </Field>
                      <Field label="Phone Number" icon={TbPhone} error={errors.phone}>
                        <input type="tel" inputMode="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} placeholder="03XX-XXXXXXX"
                          className={`${inputBase} ${errors.phone ? 'border-rose-400' : 'border-slate-200'}`} />
                      </Field>
                    </div>

                    <div>
                      <p className="text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1.5">Select Dentist</p>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {DENTISTS.map((d) => {
                          const active = form.dentist === d.id;
                          return (
                            <motion.button
                              type="button" key={d.id} whileTap={{ scale: 0.97 }} onClick={() => setField('dentist', d.id)}
                              className={`relative text-left flex items-center gap-3 p-3 rounded-xl border-2 transition-colors ${
                                active ? 'border-[#0477c7] bg-sky-50' : 'border-slate-200 hover:border-sky-300 bg-white'
                              }`}
                            >
                              <span className={`grid place-items-center w-9 h-9 rounded-full shrink-0 transition-colors ${active ? 'bg-[#0477c7] text-white' : 'bg-slate-100 text-slate-500'}`}>
                                <TbStethoscope className="w-5 h-5" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-xs font-black text-slate-800 truncate">{d.name}</span>
                                <span className="block text-[10px] font-semibold text-slate-500 truncate">{d.role}</span>
                              </span>
                              {active && <motion.span layoutId="dentist-dot" className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#0477c7]" />}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Appointment Date" icon={TbCalendar} error={errors.date}>
                        <input type="date" min={todayStr} value={form.date} onChange={(e) => onDateChange(e.target.value)}
                          className={`${inputBase} ${errors.date ? 'border-rose-400' : 'border-slate-200'}`} />
                      </Field>
                      <Field label="Select Dental Service" icon={TbStethoscope} error={errors.service}>
                        <select value={form.service} onChange={(e) => setField('service', e.target.value)}
                          className={`${inputBase} appearance-none ${errors.service ? 'border-rose-400' : 'border-slate-200'}`}>
                          <option value="">Choose a service</option>
                          {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </Field>
                    </div>

                    <div>
                      <p className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1.5">
                        <span>Appointment Time</span>
                        {form.time && <span className="normal-case tracking-normal" style={{ color: TEAL }}>{form.time}</span>}
                      </p>
                      <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
                        {SLOT_GROUPS.map((g) => (
                          <div key={g.label}>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5">{g.label}</p>
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                              {TIME_SLOTS.filter((s) => s.minutes >= g.from && s.minutes <= g.to).map((s) => {
                                const disabled = slotDisabled(s.minutes);
                                const active = form.time === s.label;
                                return (
                                  <motion.button
                                    type="button" key={s.label} disabled={disabled}
                                    whileHover={disabled ? {} : { y: -2 }} whileTap={disabled ? {} : { scale: 0.93 }}
                                    onClick={() => setField('time', s.label)}
                                    className={`py-2 rounded-lg text-[11px] font-bold border transition-colors ${
                                      disabled ? 'bg-slate-100 text-slate-300 border-transparent cursor-not-allowed line-through'
                                        : active ? 'bg-[#0477c7] text-white border-[#0477c7] shadow-md shadow-sky-500/30'
                                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
                                    }`}
                                  >
                                    {s.label}
                                  </motion.button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                      <AnimatePresence>
                        {errors.time && (
                          <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                            className="flex items-center gap-1 text-[11px] font-bold text-rose-500 mt-1.5">
                            <TbAlertCircle className="w-3.5 h-3.5" /> {errors.time}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <Field label="Message" icon={TbMessage2} optional top>
                      <textarea rows={3} value={form.message} onChange={(e) => setField('message', e.target.value)}
                        placeholder="Any concern or note for the doctor..." className={`${inputBase} border-slate-200 resize-none`} />
                    </Field>

                    <motion.button
                      type="submit" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.97 }}
                      style={{ background: `linear-gradient(135deg, ${TEAL}, ${NAVY})` }}
                      className="relative overflow-hidden w-full flex items-center justify-center gap-2.5 text-white font-black text-sm uppercase tracking-wider py-4 rounded-xl shadow-xl shadow-sky-900/30"
                    >
                      <motion.span className="absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                        animate={{ x: ['-200%', '700%'] }} transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }} />
                      <TbBrandWhatsapp className="relative w-5 h-5" />
                      <span className="relative">Book Appointment</span>
                      <motion.span className="relative" animate={{ x: [0, 5, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
                        <TbArrowRight className="w-4 h-4" />
                      </motion.span>
                    </motion.button>
                    <p className="text-center text-[11px] font-semibold text-slate-500">Your details are sent only to our clinic on WhatsApp.</p>
                  </motion.form>
                )}

                {step === 'sending' && (
                  <motion.div
                    key="sending" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="min-h-[420px] h-full flex flex-col items-center justify-center text-center p-8"
                  >
                    <div className="relative w-28 h-28 grid place-items-center">
                      <motion.span className="absolute inset-0 rounded-full border-4 border-sky-100" style={{ borderTopColor: TEAL }}
                        animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
                      <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.2, repeat: Infinity }}
                        className="grid place-items-center w-16 h-16 rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/40">
                        <TbBrandWhatsapp className="w-9 h-9" />
                      </motion.span>
                    </div>
                    <h4 className="mt-6 text-lg font-black text-slate-900 uppercase tracking-tight">Opening WhatsApp...</h4>
                    <p className="text-xs font-semibold text-slate-500 mt-1">Preparing your appointment request</p>
                    <div className="mt-5 w-48 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div className="h-full" style={{ background: `linear-gradient(90deg, ${TEAL_LIGHT}, ${TEAL})` }}
                        initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
                    </div>
                  </motion.div>
                )}

                {step === 'done' && (
                  <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}
                    className="p-6 sm:p-8 flex flex-col items-center text-center">
                    <div className="relative w-24 h-24 grid place-items-center">
                      <motion.span className="absolute inset-0 rounded-full bg-emerald-400/25"
                        animate={{ scale: [1, 1.5], opacity: [0.7, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }} />
                      <svg viewBox="0 0 52 52" className="relative w-24 h-24">
                        <motion.circle cx="26" cy="26" r="23" fill="#10b981" initial={{ scale: 0 }} animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 260, damping: 18 }} style={{ transformOrigin: 'center' }} />
                        <motion.path d="M15 27 l8 8 l15 -17" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 0.5 }} />
                      </svg>
                    </div>
                    <h4 className="mt-5 text-2xl font-black uppercase tracking-tight" style={{ color: NAVY }}>Request Sent!</h4>
                    <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-black uppercase tracking-wider">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                      </span>
                      Status: Awaiting Confirmation
                    </div>
                    <p className="mt-4 text-sm font-medium text-slate-700 max-w-md leading-relaxed">
                      Your appointment request has been prepared for Dr. Shayan&apos;s team on WhatsApp. Please wait for a confirmation message from us on WhatsApp.
                    </p>
                    <p className="mt-2 text-xs font-bold text-slate-500 max-w-sm">
                      Make sure you tapped <span className="text-emerald-600">Send</span> in WhatsApp so we receive it.
                    </p>
                    <div className="mt-5 w-full max-w-md rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left space-y-2">
                      {[['Patient', form.name], ['Dentist', dentistName], ['Service', form.service], ['Date', prettyDate], ['Time', form.time],
                        ...(clinic ? [['Clinic', clinic]] : [])].map(([k, v], i) => (
                        <motion.div key={k} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.07 }}
                          className="flex justify-between gap-4 text-xs">
                          <span className="font-black uppercase tracking-wider text-slate-500">{k}</span>
                          <span className="font-bold text-slate-800 text-right">{v}</span>
                        </motion.div>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full max-w-md">
                      <motion.a href={waUrl} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                        className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-lg shadow-emerald-500/30">
                        <TbBrandWhatsapp className="w-5 h-5" /> Open WhatsApp Again
                      </motion.a>
                      <motion.button type="button" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setOpen(false)}
                        className="flex-1 border-2 border-slate-200 hover:border-[#0477c7] text-slate-700 font-black text-xs uppercase tracking-wider py-3.5 rounded-xl">
                        Close
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/* =========================================================
   LOCATION SECTION
   ========================================================= */
const DAYS = [
  { d: 0, l: 'Sun' }, { d: 1, l: 'Mon' }, { d: 2, l: 'Tue' }, { d: 3, l: 'Wed' },
  { d: 4, l: 'Thu' }, { d: 5, l: 'Fri' }, { d: 6, l: 'Sat' },
];

const listContainer = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } };
const listItem = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

const Location = () => {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState(locations[0]);
  const [today, setToday] = useState(null);
  const [openNow, setOpenNow] = useState(false);

  useEffect(() => {
    const tick = () => {
      const n = new Date();
      const m = n.getHours() * 60 + n.getMinutes();
      setToday(n.getDay());
      setOpenNow(n.getDay() !== 5 && m >= 600 && m < 1320);
    };
    tick();
    const t = setInterval(tick, 60000);
    return () => clearInterval(t);
  }, []);

  const clinicLabel = `${selected.name} (${selected.area})`;
  const ticker = useMemo(() => [...locations, ...locations, ...locations, ...locations], []);
  const loop = (extra) => (reduce ? {} : extra);

  return (
    <section id="locations" className="relative py-12 lg:py-20 overflow-hidden border-t border-slate-200 font-sans" style={{ background: '#ffffff' }}>
      {/* ambient */}
      <motion.div className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full blur-3xl pointer-events-none" style={{ background: `${TEAL}26` }}
        {...loop({ animate: { x: [0, 50, 0], y: [0, 30, 0] }, transition: { duration: 14, repeat: Infinity, ease: 'easeInOut' } })} />
      <motion.div className="absolute -bottom-28 -right-24 w-[420px] h-[420px] rounded-full blur-3xl pointer-events-none" style={{ background: `${NAVY}1f` }}
        {...loop({ animate: { x: [0, -50, 0], y: [0, -30, 0] }, transition: { duration: 16, repeat: Infinity, ease: 'easeInOut' } })} />
      <div className="absolute inset-0 pointer-events-none opacity-60"
        style={{ backgroundImage: `radial-gradient(${NAVY}14 1px, transparent 1px)`, backgroundSize: '24px 24px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-8 lg:mb-12">
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="relative inline-flex items-center gap-2 overflow-hidden px-3.5 py-1.5 rounded-full border text-xs font-bold"
            style={{ background: MINT, borderColor: `${TEAL}55`, color: NAVY }}
          >
            <motion.span className="absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white to-transparent"
              {...loop({ animate: { x: ['-150%', '700%'] }, transition: { duration: 2.6, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' } })} />
            <TbSparkles className="relative w-3.5 h-3.5" style={{ color: TEAL }} />
            <span className="relative">5 clinics across Karachi</span>
          </motion.span>

          <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight leading-[1.05]" style={{ color: NAVY }}>
            {['Find', 'your', 'nearest'].map((w, i) => (
              <span key={w} className="inline-block overflow-hidden align-bottom pb-1 mr-[0.25em]">
                <motion.span className="inline-block" initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease }}>{w}</motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden align-bottom pb-1">
              <motion.span
                className="inline-block"
                initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3, ease }}
              >
                <motion.span
                  className="inline-block"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${TEAL}, ${NAVY}, ${TEAL_LIGHT}, ${TEAL})`,
                    backgroundSize: '200% auto', WebkitBackgroundClip: 'text', backgroundClip: 'text',
                    color: 'transparent', WebkitTextFillColor: 'transparent',
                  }}
                  {...loop({ animate: { backgroundPosition: ['0% 50%', '200% 50%'] }, transition: { duration: 6, repeat: Infinity, ease: 'linear' } })}
                >
                  chair.
                </motion.span>
              </motion.span>
            </span>
          </h2>
          <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-3 text-sm sm:text-base font-medium text-slate-600">
            Pick a clinic, check the map, then book your consultation in under a minute.
          </motion.p>
        </div>

        {/* TICKER */}
        <div className="relative overflow-hidden rounded-full border bg-white/70 backdrop-blur mb-6" style={{ borderColor: `${TEAL}33` }}>
          <motion.div className="flex w-max items-center gap-8 py-2.5 pr-8"
            {...loop({ animate: { x: ['0%', '-50%'] }, transition: { duration: 34, repeat: Infinity, ease: 'linear' } })}>
            {[...ticker, ...ticker].map((l, i) => (
              <span key={i} className="flex items-center gap-2 text-xs font-bold whitespace-nowrap" style={{ color: NAVY }}>
                {l.image ? (
                  <img
                    src={l.image}
                    alt={l.name}
                    className="w-6 h-6 shrink-0 rounded-full bg-white object-contain p-[1px] border border-slate-200"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ) : (
                  <TbMapPin className="w-4 h-4" style={{ color: TEAL }} />
                )}
                {l.area}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* ===== 1. CONSULTATION TICKET ===== */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotate: -2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease }} className="lg:col-span-4 relative"
          >
            <div className="relative h-full rounded-3xl p-[2px] overflow-hidden shadow-2xl" style={{ boxShadow: `0 30px 70px -30px ${NAVY}aa` }}>
              <motion.span className="absolute -inset-[100%]"
                style={{ background: `conic-gradient(from 0deg, transparent 0 62%, ${TEAL_LIGHT} 82%, #fff 100%)` }}
                {...loop({ animate: { rotate: 360 }, transition: { duration: 7, repeat: Infinity, ease: 'linear' } })} />
              <div className="relative h-full rounded-[calc(1.5rem-2px)] overflow-hidden text-white flex flex-col"
                style={{ background: `linear-gradient(165deg, ${NAVY_DEEP} 0%, ${NAVY} 60%, #035a98 100%)` }}>
                <div className="absolute inset-0 opacity-40 pointer-events-none"
                  style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

                {/* top half */}
                <div className="relative p-6 sm:p-7 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-sky-200">
                      <TbStethoscope className="w-4 h-4" /> Dr. Shayan Ahmed
                    </span>
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                      openNow ? 'bg-emerald-400/15 border-emerald-300/40 text-emerald-200' : 'bg-rose-400/15 border-rose-300/40 text-rose-200'}`}>
                      <span className="relative flex h-2 w-2">
                        {openNow && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />}
                        <span className={`relative inline-flex h-2 w-2 rounded-full ${openNow ? 'bg-emerald-300' : 'bg-rose-300'}`} />
                      </span>
                      {openNow ? 'Open now' : 'Closed now'}
                    </span>
                  </div>

                  <h3 className="mt-5 text-3xl sm:text-4xl font-black leading-[1.05] tracking-tight">
                    Book a<br />consultation
                  </h3>
                  <p className="mt-3 text-sm text-slate-200 font-medium leading-relaxed max-w-[26ch]">
                    Choose a date and time. We confirm on WhatsApp.
                  </p>

                  {/* orbiting calendar */}
                  <div className="absolute right-5 top-16 w-24 h-24 grid place-items-center">
                    {[0, 1].map((r) => (
                      <motion.span key={r} className="absolute inset-0 rounded-full border border-sky-300/50"
                        {...loop({ animate: { scale: [0.7, 1.4], opacity: [0.7, 0] }, transition: { duration: 3, repeat: Infinity, ease: 'easeOut', delay: r * 1.5 } })} />
                    ))}
                    <motion.span className="absolute inset-1 rounded-full border border-dashed border-white/30"
                      {...loop({ animate: { rotate: 360 }, transition: { duration: 18, repeat: Infinity, ease: 'linear' } })} />
                    <motion.div className="absolute inset-1"
                      {...loop({ animate: { rotate: -360 }, transition: { duration: 8, repeat: Infinity, ease: 'linear' } })}>
                      <span className="absolute -top-1 left-1/2 -ml-1.5 w-3 h-3 rounded-full bg-sky-300 shadow-[0_0_12px_3px_rgba(56,168,238,0.7)]" />
                    </motion.div>
                    <motion.span className="relative grid place-items-center w-14 h-14 rounded-2xl bg-white text-[#0B2347] shadow-xl"
                      {...loop({ animate: { y: [0, -5, 0], rotate: [0, 4, 0] }, transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' } })}>
                      <TbCalendarPlus className="w-8 h-8" style={{ color: TEAL }} />
                    </motion.span>
                  </div>
                </div>

                {/* perforation */}
                <div className="relative h-6 shrink-0">
                  <span className="absolute -left-3 top-0 w-6 h-6 rounded-full" style={{ background: '#ffffff' }} />
                  <span className="absolute -right-3 top-0 w-6 h-6 rounded-full" style={{ background: '#ffffff' }} />
                  <motion.span className="absolute left-5 right-5 top-3 border-t-2 border-dashed border-white/30"
                    {...loop({ animate: { opacity: [0.4, 1, 0.4] }, transition: { duration: 2.4, repeat: Infinity } })} />
                </div>

                {/* bottom half */}
                <div className="relative p-6 sm:p-7 pt-4 space-y-3">
                  <AnimatePresence mode="wait">
                    <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }} className="flex items-start gap-2.5 rounded-xl bg-white/10 border border-white/20 p-3">
                      <span className="grid place-items-center w-9 h-9 rounded-lg bg-white shrink-0 overflow-hidden">
                        {selected.image ? (
                          <img src={selected.image} alt={selected.name} className="w-7 h-7 object-contain" />
                        ) : (
                          <TbMapPin className="w-5 h-5" style={{ color: TEAL }} />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-sky-200">Selected clinic</p>
                        <p className="text-sm font-black leading-tight">{selected.name}</p>
                        <p className="text-xs text-slate-200 font-medium">{selected.area}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <motion.button
                    type="button" onClick={() => openBooking({ clinic: clinicLabel, service: 'Consultation' })}
                    whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
                    className="relative overflow-hidden w-full flex items-center justify-center gap-2 bg-white font-black text-sm py-3.5 rounded-xl shadow-xl shadow-black/30"
                    style={{ color: NAVY }}
                  >
                    <motion.span className="absolute inset-0 rounded-xl border-2" style={{ borderColor: TEAL_LIGHT }}
                      {...loop({ animate: { opacity: [0.7, 0], scale: [1, 1.12] }, transition: { duration: 1.8, repeat: Infinity, ease: 'easeOut' } })} />
                    <motion.span className="absolute inset-y-0 w-14 -skew-x-12 bg-gradient-to-r from-transparent via-sky-200/70 to-transparent"
                      {...loop({ animate: { x: ['-200%', '600%'] }, transition: { duration: 1.8, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' } })} />
                    <TbCalendarPlus className="relative w-5 h-5" style={{ color: TEAL }} />
                    <span className="relative">Book consultation</span>
                    <motion.span className="relative" {...loop({ animate: { x: [0, 5, 0] }, transition: { duration: 1.2, repeat: Infinity } })}>
                      <TbArrowRight className="w-4 h-4" />
                    </motion.span>
                  </motion.button>

                  <div className="grid grid-cols-2 gap-2">
                    <a href={waLink('Hello Dr. Shayan, I would like to book a consultation.')} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 transition-colors text-white text-xs font-bold py-2.5">
                      <TbBrandWhatsapp className="w-4 h-4" /> {WHATSAPP_DISPLAY}
                    </a>
                    <a href={`tel:${CALL_NUMBER}`}
                      className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 transition-colors text-white text-xs font-bold py-2.5">
                      <TbPhone className="w-4 h-4" /> {CALL_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ===== 2. BRANCH LIST ===== */}
          <motion.div
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="lg:col-span-4 bg-white rounded-3xl border p-4 sm:p-5 shadow-xl flex flex-col"
            style={{ borderColor: `${TEAL}2e`, boxShadow: `0 24px 60px -34px ${NAVY}88` }}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <h4 className="text-base font-black" style={{ color: NAVY }}>Choose a clinic</h4>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full border" style={{ background: MINT, color: TEAL, borderColor: `${TEAL}44` }}>
                {locations.length} locations
              </span>
            </div>

            <motion.div variants={listContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-2 flex-1">
              {locations.map((loc, idx) => {
                const active = selected.id === loc.id;
                return (
                  <motion.button
                    key={loc.id} type="button" variants={listItem} onClick={() => setSelected(loc)}
                    whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}
                    className="relative w-full text-left flex items-center gap-3 p-3 rounded-2xl border transition-colors"
                    style={{ borderColor: active ? 'transparent' : '#e2e8f0', background: active ? 'transparent' : '#f8fafc' }}
                  >
                    {active && (
                      <motion.span layoutId="branch-active" className="absolute inset-0 rounded-2xl"
                        style={{ background: `linear-gradient(120deg, ${NAVY}, #035a98)`, boxShadow: `0 14px 30px -14px ${NAVY}cc` }}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative grid place-items-center w-10 h-10 rounded-xl shrink-0 overflow-hidden bg-white border border-slate-200">
                      {loc.image ? (
                        <img
                          src={loc.image}
                          alt={loc.name}
                          className="w-8 h-8 object-contain"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                      ) : (
                        <span className="text-sm font-black" style={{ color: NAVY }}>{idx + 1}</span>
                      )}
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span className={`block text-sm font-black leading-tight truncate ${active ? 'text-white' : 'text-slate-800'}`}>{loc.name}</span>
                      <span className={`block text-xs font-semibold truncate mt-0.5 ${active ? 'text-sky-200' : 'text-slate-500'}`}>{loc.area}</span>
                    </span>
                    <AnimatePresence>
                      {active && (
                        <motion.span initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}
                          className="relative grid place-items-center w-6 h-6 rounded-full" style={{ background: TEAL_LIGHT, color: NAVY }}>
                          <TbCheck className="w-4 h-4" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </motion.div>

            <p className="mt-3 text-[11px] font-medium text-slate-500 text-center">
              Your selected clinic is added to the booking request.
            </p>
          </motion.div>

          {/* ===== 3. MAP + HOURS ===== */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotate: 2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="lg:col-span-4 bg-white rounded-3xl border p-4 sm:p-5 shadow-xl flex flex-col gap-3"
            style={{ borderColor: `${TEAL}2e`, boxShadow: `0 24px 60px -34px ${NAVY}88` }}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-base font-black" style={{ color: NAVY }}>Location map</h4>
              <a href={selected.mapUrl} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold hover:underline" style={{ color: TEAL }}>
                Open in Google Maps <TbExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative h-[170px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <AnimatePresence mode="wait">
                <motion.iframe key={selected.id} title={`Map of ${selected.name}`} src={selected.mapEmbedUrl}
                  initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full border-0" loading="lazy" allowFullScreen />
              </AnimatePresence>
              {/* scanning line that plays once per clinic change */}
              <motion.span key={`scan-${selected.id}`} className="absolute inset-x-0 h-12 pointer-events-none"
                style={{ background: `linear-gradient(to bottom, transparent, ${TEAL_LIGHT}55, transparent)` }}
                initial={{ y: '-100%' }} animate={{ y: '420%' }} transition={{ duration: 1.1, ease: 'easeInOut' }} />
              <span className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-inset ring-black/5" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }} className="rounded-2xl border p-3" style={{ background: MINT, borderColor: `${TEAL}33` }}>
                <p className="flex items-center gap-2 text-sm font-black" style={{ color: NAVY }}>
                  {selected.image ? (
                    <img
                      src={selected.image}
                      alt={selected.name}
                      className="w-7 h-7 shrink-0 rounded-full bg-white object-contain p-[1px] border border-slate-200"
                    />
                  ) : (
                    <TbMapPin className="w-4 h-4 shrink-0" style={{ color: TEAL }} />
                  )}
                  <span className="truncate">{selected.name}</span>
                </p>
                <p className="mt-1 pl-9 text-xs font-medium text-slate-600 leading-snug">{selected.address}</p>
              </motion.div>
            </AnimatePresence>

            {/* hours with live weekday strip */}
            <div className="rounded-2xl border border-slate-200 p-3">
              <div className="flex items-center gap-2">
                <span className="grid place-items-center w-8 h-8 rounded-lg" style={{ background: MINT, color: TEAL }}>
                  <TbClock className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-black" style={{ color: NAVY }}>10:00 AM – 10:00 PM</p>
                  <p className="text-[11px] font-semibold text-slate-500">Closed on Fridays</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1">
                {DAYS.map((x, i) => {
                  const closed = x.d === 5;
                  const isToday = today === x.d;
                  return (
                    <motion.span
                      key={x.d} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.05 }}
                      className={`relative text-center text-[10px] font-bold py-1.5 rounded-lg border ${
                        closed ? 'bg-rose-50 border-rose-200 text-rose-500 line-through'
                          : isToday ? 'text-white border-transparent' : 'bg-slate-50 border-slate-200 text-slate-600'}`}
                      style={isToday && !closed ? { background: TEAL } : undefined}
                    >
                      {x.l}
                      {isToday && (
                        <motion.span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400"
                          {...loop({ animate: { scale: [1, 1.5, 1] }, transition: { duration: 1.4, repeat: Infinity } })} />
                      )}
                    </motion.span>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-auto">
              <motion.a href="https://www.instagram.com/drshayandentalclinic/" target="_blank" rel="noreferrer" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-pink-50 text-pink-600 hover:bg-pink-100 transition-colors text-xs font-bold">
                <TbBrandInstagram className="w-4 h-4" /> Instagram
              </motion.a>
              <motion.a href="https://www.facebook.com/shayan.ahmed.581161" target="_blank" rel="noreferrer" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors text-xs font-bold">
                <TbBrandFacebook className="w-4 h-4" /> Facebook
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Agar About page isi screen par hai (jahan BookingModal pehle se hai) to ye line hata dein */}
      <BookingModal />
    </section>
  );
};

export default Location;