import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useInView,
  animate,
} from 'framer-motion';
import {
  TbMapPin,
  TbPhone,
  TbMail,
  TbBrandWhatsapp,
  TbBrandInstagram,
  TbBrandFacebook,
  TbClock,
  TbExternalLink,
  TbCalendarPlus,
  TbCalendar,
  TbArrowRight,
  TbSparkles,
  TbCertificate,
  TbX,
  TbUser,
  TbStethoscope,
  TbMessage2,
  TbAlertCircle,
} from 'react-icons/tb';

/* =========================================================
   CONFIG (sab kuch yahin se change hoga)
   ========================================================= */
const BLUE = '#0477c7';
const BLUE_DARK = '#035a98';
const BLUE_DEEP = '#02406d';
const BLUE_LIGHT = '#38a8ee';
const BLUE_SOFT = '#e8f3fb';
const ease = [0.22, 1, 0.36, 1];

const WHATSAPP_NUMBER = '923702001571';
const WHATSAPP_DISPLAY = '0370-2001571';
const waLink = (text = '') => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Dr. Shayan ki image (public folder mein)
const DR_IMAGE = '/drshayanlogo.png';

// Naya dentist add karna ho to yahan ek object aur daal do
const DENTISTS = [
  { id: 'shayan', name: 'Dr. Shayan Ahmed', role: 'Consultant Orthodontist' },
  { id: 'any', name: 'Any Available Dentist', role: 'First available slot' },
];

const SERVICES = [
  'Consultation',
  'Orthodontics / Braces',
  'Clear Aligners',
  'Root Canal Treatment',
  'Crowns & Bridges',
  'Scaling & Polishing',
  'Dental Implants',
  'Zirconia Crowns',
  'Extraction',
  'Surgical Extractions',
  'Paediatric Dentistry',
  'C-Implants',
];

const fmtTime = (m) => {
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${h % 12 || 12}:${mm < 10 ? '0' + mm : mm} ${h >= 12 ? 'PM' : 'AM'}`;
};
// 10:00 AM se 9:30 PM tak, har 30 minute
const TIME_SLOTS = Array.from({ length: 24 }, (_, i) => 600 + i * 30).map((m) => ({
  minutes: m,
  label: fmtTime(m),
}));
const SLOT_GROUPS = [
  { label: 'Morning', from: 600, to: 719 },
  { label: 'Afternoon', from: 720, to: 1019 },
  { label: 'Evening', from: 1020, to: 1300 },
];

// Logos public folder mein hain: dsdw.jpg, khanlogo.jpg, altamash.png, faceart.jpg, hamza.png
const locations = [
  {
    id: 1,
    name: 'DSDW Clinic',
    tag: 'Orangi Town',
    address: '14/A, 1st Floor, LS-38, Near Meezan Bank, Sector 14, Orangi Town, Karachi, 75800',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=DSDW+Clinic+Sector+14+Orangi+Town+Karachi',
    image: '/dsdw.jpg',
  },
  {
    id: 2,
    name: 'Khan Dental and ENT Services',
    tag: 'Sakhi Hassan',
    address: 'Shop # A1-2, Block M, North Nazimabad Town, Karachi, 74700',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Khan+Dental+and+ENT+Services+Block+M+North+Nazimabad+Karachi',
    image: '/khanlogo.jpg',
  },
  {
    id: 3,
    name: 'The Altemash Dental Clinic',
    tag: 'Shah Faisal Colony',
    address: 'WX8C+H5Q, Shah Faisal Colony, Baldia Town, Karachi',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Altemash+Dental+Clinic+Shah+Faisal+Colony+Baldia+Town+Karachi',
    image: '/altamash.png',
  },
  {
    id: 4,
    name: 'Face Art Dental Clinic',
    tag: 'Block N',
    address: 'Shop No. 1, Plot, Block N, North Nazimabad Town, Karachi, 74600',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Face+Art+Dental+Clinic+Block+N+North+Nazimabad+Karachi',
    image: '/faceart.jpg',
  },
  {
    id: 5,
    name: 'Hamza Dental Clinic',
    tag: 'Sector 5-J',
    address: 'Plot 741, Street 32, Sector 5-J, Baldia Town, Karachi',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Hamza+Dental+Clinic+Sector+5-J+Baldia+Town+Karachi',
    image: '/hamza.png',
  },
];

const treatments = [
  'Braces & Orthodontics',
  'Clear Aligners',
  'Dental Implants',
  'Root Canal Treatment',
  'Crowns & Zirconia',
  'Scaling & Polishing',
  'Tooth Extractions',
  'Paediatric Dentistry',
];

const lgSpans = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3'];

const particles = [
  { l: '6%', s: 4, d: 9, delay: 0 },
  { l: '14%', s: 3, d: 12, delay: 2 },
  { l: '22%', s: 5, d: 10, delay: 4 },
  { l: '31%', s: 3, d: 13, delay: 1 },
  { l: '40%', s: 4, d: 9, delay: 5 },
  { l: '49%', s: 3, d: 11, delay: 3 },
  { l: '58%', s: 5, d: 14, delay: 0.5 },
  { l: '66%', s: 3, d: 10, delay: 6 },
  { l: '74%', s: 4, d: 12, delay: 2.5 },
  { l: '82%', s: 3, d: 9, delay: 4.5 },
  { l: '90%', s: 5, d: 13, delay: 1.5 },
  { l: '96%', s: 3, d: 11, delay: 3.5 },
];

// gradient text on WHITE background
const gradStyle = {
  backgroundImage: `linear-gradient(90deg, ${BLUE}, ${BLUE_LIGHT}, ${BLUE_DARK}, ${BLUE})`,
  backgroundSize: '200% auto',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  WebkitTextFillColor: 'transparent',
};
// gradient text on BLUE background (stays bright + readable)
const gradStyleLight = {
  backgroundImage: 'linear-gradient(90deg,#ffffff,#bfe3fa,#ffffff,#8fd0f7)',
  backgroundSize: '200% auto',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: '#ffffff',
  WebkitTextFillColor: 'transparent',
};

/* Kahin se bhi modal kholne ke liye (Header / Hero mein):
   window.dispatchEvent(new CustomEvent('open-booking'))
   ya clinic ke saath: new CustomEvent('open-booking', { detail: { clinic: 'Name' } }) */
export const openBooking = (detail = {}) =>
  window.dispatchEvent(new CustomEvent('open-booking', { detail }));

/* =========================================================
   SMALL HELPERS
   ========================================================= */
function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (l) => setV(Math.round(l)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  );
}

/* FIX: pehle trigger clipped (overflow-hidden) element par tha, isi liye heading kabhi
   nazar nahi aati thi. Ab trigger bahar wale wrapper par hai, text hamesha aayega. */
const wordVariants = {
  hidden: { y: '110%' },
  show: (d) => ({ y: 0, transition: { duration: 0.7, delay: d, ease } }),
};

function Words({ text, accent = false, light = false, delay = 0 }) {
  return text.split(' ').map((w, i) => (
    <motion.span
      key={i}
      className="inline-block overflow-hidden align-bottom pb-1 mr-[0.25em]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 'some' }}
    >
      <motion.span className="inline-block" variants={wordVariants} custom={delay + i * 0.07}>
        {accent ? (
          <motion.span
            className="inline-block"
            style={light ? gradStyleLight : gradStyle}
            animate={{ backgroundPosition: ['0% 50%', '200% 50%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          >
            {w}
          </motion.span>
        ) : (
          w
        )}
      </motion.span>
    </motion.span>
  ));
}

// Mouse ke saath chalne wali glow (spotlight) card
function SpotCard({ children, className = '', innerClassName = '', glow = 'rgba(255,255,255,0.18)', size = 320, style }) {
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`;
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(-999);
        my.set(-999);
      }}
      style={style}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div className="pointer-events-none absolute inset-0 z-0" style={{ background: bg }} />
      <div className={`relative z-10 ${innerClassName}`}>{children}</div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/* =========================================================
   BRANCH CARD (3D tilt + spotlight + spinning border)
   ========================================================= */
function BranchCard({ loc, idx, span }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 16 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 16 });
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const glow = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, rgba(255,255,255,0.2), transparent 70%)`;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
    mx.set(-999);
    my.set(-999);
  };

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 80, rotateX: -18, scale: 0.92 },
        show: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { duration: 0.9, ease } },
      }}
      style={{ perspective: 1000 }}
      className={`group min-w-[84%] sm:min-w-[60%] md:min-w-0 snap-center ${span}`}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5 + idx * 0.5, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.3 }}
        className="h-full"
      >
        <motion.div
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative h-full rounded-3xl p-[1.5px] overflow-hidden shadow-xl shadow-black/25 group-hover:shadow-2xl group-hover:shadow-sky-300/30 transition-shadow duration-300"
        >
          {/* spinning gradient border */}
          <motion.span
            className="absolute -inset-[100%] opacity-50 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: 'conic-gradient(from 0deg, transparent 0 55%, #7cc4f2 78%, #ffffff 100%)' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />
          <span className="absolute inset-0 bg-white/15" />

          {/* card body */}
          <div
            className="relative h-full rounded-[calc(1.5rem-1.5px)] overflow-hidden flex flex-col"
            style={{ background: `linear-gradient(160deg, ${BLUE_DARK} 0%, #034b82 55%, ${BLUE_DEEP} 100%)` }}
          >
            <motion.div className="pointer-events-none absolute inset-0 z-0" style={{ background: glow }} />

            {/* shimmer sweep */}
            <motion.span
              className="pointer-events-none absolute inset-y-0 w-20 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent z-0"
              animate={{ x: ['-200%', '800%'] }}
              transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 3 + idx, ease: 'easeInOut' }}
            />

            <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-1">
              {/* outlined watermark number */}
              <span
                aria-hidden="true"
                className="absolute -top-1 right-3 text-7xl sm:text-8xl font-black leading-none select-none pointer-events-none transition-all duration-500 group-hover:-translate-y-1"
                style={{ WebkitTextStroke: '1.5px rgba(191,227,250,0.35)', color: 'transparent' }}
              >
                0{loc.id}
              </span>

              <div className="relative flex items-center justify-between gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-white bg-white/15 border border-white/30 px-3 py-1 rounded-full">
                  {loc.tag}
                </span>
              </div>

              {/* logo (ya pin) with radar */}
              <div className="relative mt-5 flex items-center gap-3">
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open in Google Maps"
                  className="relative grid place-items-center w-12 h-12 shrink-0"
                >
                  {[0, 1].map((r) => (
                    <motion.span
                      key={r}
                      className="absolute inset-0 rounded-full border-2 border-sky-200/70"
                      animate={{ scale: [0.8, 1.7], opacity: [0.8, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: r * 1.1 + idx * 0.25 }}
                    />
                  ))}
                  <motion.span
                    whileHover={{ scale: 1.15, rotate: -8 }}
                    className="relative grid place-items-center w-11 h-11 rounded-full bg-white shadow-lg shadow-black/20 overflow-hidden"
                  >
                    {loc.image ? (
                      <img
                        src={loc.image}
                        alt={loc.name}
                        className="w-8 h-8 rounded-full object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = 'block';
                        }}
                      />
                    ) : null}
                    <motion.span
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      style={{ display: loc.image ? 'none' : 'block' }}
                    >
                      <TbMapPin className="w-6 h-6" style={{ color: BLUE }} />
                    </motion.span>
                  </motion.span>
                </a>
                <h4 className="font-black text-base sm:text-lg leading-snug text-white">{loc.name}</h4>
              </div>

              <p className="relative mt-3 text-[13px] sm:text-sm text-sky-50 leading-relaxed font-medium flex-1">
                {loc.address}
              </p>

              <a
                href={loc.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-3 inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-sky-200 hover:text-white transition-colors"
              >
                <span>Open Map</span>
                <TbExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </a>

              <div className="relative mt-4 pt-4 border-t border-white/20 flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-xs font-bold text-sky-100">
                  <TbClock className="w-4 h-4" /> By Appointment
                </span>
                <motion.button
                  type="button"
                  onClick={() => openBooking({ clinic: `${loc.name} (${loc.tag})` })}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.94 }}
                  className="relative overflow-hidden flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider px-4 py-2 rounded-lg shadow-lg shadow-black/20 bg-white"
                  style={{ color: BLUE_DARK }}
                >
                  <motion.span
                    className="absolute inset-y-0 w-8 -skew-x-12 bg-gradient-to-r from-transparent via-sky-200/70 to-transparent"
                    animate={{ x: ['-200%', '500%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
                  />
                  <span className="relative">Confirm</span>
                  <motion.span className="relative" animate={{ x: [0, 4, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
                    <TbArrowRight className="w-3.5 h-3.5" />
                  </motion.span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* =========================================================
   BOOKING MODAL
   ========================================================= */
const emptyForm = { name: '', phone: '', dentist: 'shayan', date: '', time: '', service: '', message: '' };
const pad = (n) => String(n).padStart(2, '0');
const toYMD = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYMD = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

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
            style={{ color: BLUE }}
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
    ? parseYMD(form.date).toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : '';

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    const lines = [
      '*New Appointment Request*',
      '',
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-0 bg-[#02263f]/70 backdrop-blur-md" onClick={() => setOpen(false)} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book an appointment"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.45, ease }}
            className="relative w-full max-w-4xl max-h-[94vh] sm:max-h-[90vh] rounded-t-3xl sm:rounded-3xl overflow-hidden bg-white shadow-2xl shadow-black/40 flex flex-col md:flex-row"
          >
            <motion.button
              whileHover={{ rotate: 90, scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 z-30 grid place-items-center w-9 h-9 rounded-full bg-white/90 md:bg-slate-100 text-slate-700 shadow"
            >
              <TbX className="w-5 h-5" />
            </motion.button>

            {/* LEFT INFO PANEL */}
            <div
              className="relative md:w-[36%] shrink-0 text-white overflow-hidden p-5 md:p-8"
              style={{ background: `linear-gradient(160deg, ${BLUE_DEEP} 0%, ${BLUE_DARK} 45%, ${BLUE} 100%)` }}
            >
              <motion.div
                className="absolute -top-16 -left-16 w-56 h-56 rounded-full blur-3xl bg-sky-300/40"
                animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute -bottom-20 -right-10 w-64 h-64 rounded-full blur-3xl bg-white/15"
                animate={{ x: [0, -30, 0], y: [0, -30, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />

              <div className="relative z-10 h-full flex flex-col">
                <div className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/30 text-white text-[10px] font-black uppercase tracking-wider">
                  <TbSparkles className="w-3.5 h-3.5" /> Online Booking
                </div>
                <h3 className="mt-3 md:mt-5 text-xl md:text-3xl font-black uppercase leading-tight tracking-tight pr-10 md:pr-0">
                  Book Your <span className="text-sky-200">Smile</span> Visit
                </h3>
                <p className="hidden md:block mt-2 text-xs text-sky-50 font-medium leading-relaxed">
                  Fill in your details and send them straight to our team on WhatsApp.
                </p>

                <ol className="hidden md:block mt-7 space-y-5 relative">
                  <span className="absolute left-[15px] top-4 bottom-4 w-px bg-white/25" />
                  {steps.map((s, i) => (
                    <motion.li
                      key={s.n}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.12, duration: 0.5, ease }}
                      className="relative flex gap-3"
                    >
                      <span
                        className="relative grid place-items-center w-8 h-8 rounded-full bg-white text-[10px] font-black shrink-0"
                        style={{ color: BLUE_DARK }}
                      >
                        {s.n}
                      </span>
                      <div>
                        <p className="text-sm font-black">{s.t}</p>
                        <p className="text-[11px] text-sky-50 font-medium">{s.d}</p>
                      </div>
                    </motion.li>
                  ))}
                </ol>

                <div className="hidden md:block mt-auto pt-7 space-y-2 text-xs font-bold text-white">
                  <p className="flex items-center gap-2">
                    <TbClock className="w-4 h-4 text-sky-200" /> Sat - Thu · 10 AM - 10 PM
                  </p>
                  <p className="flex items-center gap-2">
                    <TbBrandWhatsapp className="w-4 h-4 text-sky-200" /> {WHATSAPP_DISPLAY}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                {/* ===== FORM ===== */}
                {step === 'form' && (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    noValidate
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                    className="p-5 sm:p-7 space-y-4"
                  >
                    {clinic && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[11px] font-black">
                        <TbMapPin className="w-3.5 h-3.5" /> {clinic}
                        <button
                          type="button"
                          onClick={() => setClinic('')}
                          className="ml-1 text-sky-600 hover:text-sky-900"
                          aria-label="Remove clinic"
                        >
                          <TbX className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Patient Name" icon={TbUser} error={errors.name}>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setField('name', e.target.value)}
                          placeholder="Full name"
                          className={`${inputBase} ${errors.name ? 'border-rose-400' : 'border-slate-200'}`}
                        />
                      </Field>
                      <Field label="Phone Number" icon={TbPhone} error={errors.phone}>
                        <input
                          type="tel"
                          inputMode="tel"
                          value={form.phone}
                          onChange={(e) => setField('phone', e.target.value)}
                          placeholder="03XX-XXXXXXX"
                          className={`${inputBase} ${errors.phone ? 'border-rose-400' : 'border-slate-200'}`}
                        />
                      </Field>
                    </div>

                    <div>
                      <p className="text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1.5">
                        Select Dentist
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {DENTISTS.map((d) => {
                          const active = form.dentist === d.id;
                          return (
                            <motion.button
                              type="button"
                              key={d.id}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => setField('dentist', d.id)}
                              className={`relative text-left flex items-center gap-3 p-3 rounded-xl border-2 transition-colors ${
                                active ? 'border-[#0477c7] bg-sky-50' : 'border-slate-200 hover:border-sky-300 bg-white'
                              }`}
                            >
                              <span
                                className={`grid place-items-center w-9 h-9 rounded-full shrink-0 transition-colors ${
                                  active ? 'bg-[#0477c7] text-white' : 'bg-slate-100 text-slate-500'
                                }`}
                              >
                                <TbStethoscope className="w-5 h-5" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-xs font-black text-slate-800 truncate">{d.name}</span>
                                <span className="block text-[10px] font-semibold text-slate-500 truncate">{d.role}</span>
                              </span>
                              {active && (
                                <motion.span
                                  layoutId="dentist-dot"
                                  className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#0477c7]"
                                />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Appointment Date" icon={TbCalendar} error={errors.date}>
                        <input
                          type="date"
                          min={todayStr}
                          value={form.date}
                          onChange={(e) => onDateChange(e.target.value)}
                          className={`${inputBase} ${errors.date ? 'border-rose-400' : 'border-slate-200'}`}
                        />
                      </Field>
                      <Field label="Select Dental Service" icon={TbStethoscope} error={errors.service}>
                        <select
                          value={form.service}
                          onChange={(e) => setField('service', e.target.value)}
                          className={`${inputBase} appearance-none ${errors.service ? 'border-rose-400' : 'border-slate-200'}`}
                        >
                          <option value="">Choose a service</option>
                          {SERVICES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>

                    <div>
                      <p className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-slate-600 mb-1.5">
                        <span>Appointment Time</span>
                        {form.time && (
                          <span className="normal-case tracking-normal" style={{ color: BLUE }}>
                            {form.time}
                          </span>
                        )}
                      </p>
                      <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
                        {SLOT_GROUPS.map((g) => (
                          <div key={g.label}>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5">
                              {g.label}
                            </p>
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                              {TIME_SLOTS.filter((s) => s.minutes >= g.from && s.minutes <= g.to).map((s) => {
                                const disabled = slotDisabled(s.minutes);
                                const active = form.time === s.label;
                                return (
                                  <motion.button
                                    type="button"
                                    key={s.label}
                                    disabled={disabled}
                                    whileHover={disabled ? {} : { y: -2 }}
                                    whileTap={disabled ? {} : { scale: 0.93 }}
                                    onClick={() => setField('time', s.label)}
                                    className={`py-2 rounded-lg text-[11px] font-bold border transition-colors ${
                                      disabled
                                        ? 'bg-slate-100 text-slate-300 border-transparent cursor-not-allowed line-through'
                                        : active
                                        ? 'bg-[#0477c7] text-white border-[#0477c7] shadow-md shadow-sky-500/30'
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
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-center gap-1 text-[11px] font-bold text-rose-500 mt-1.5"
                          >
                            <TbAlertCircle className="w-3.5 h-3.5" /> {errors.time}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <Field label="Message" icon={TbMessage2} optional top>
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={(e) => setField('message', e.target.value)}
                        placeholder="Any concern or note for the doctor..."
                        className={`${inputBase} border-slate-200 resize-none`}
                      />
                    </Field>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})` }}
                      className="relative overflow-hidden w-full flex items-center justify-center gap-2.5 text-white font-black text-sm uppercase tracking-wider py-4 rounded-xl shadow-xl shadow-sky-700/30"
                    >
                      <motion.span
                        className="absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                        animate={{ x: ['-200%', '700%'] }}
                        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
                      />
                      <TbBrandWhatsapp className="relative w-5 h-5" />
                      <span className="relative">Book Appointment</span>
                      <motion.span className="relative" animate={{ x: [0, 5, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
                        <TbArrowRight className="w-4 h-4" />
                      </motion.span>
                    </motion.button>
                    <p className="text-center text-[11px] font-semibold text-slate-500">
                      Your details are sent only to our clinic on WhatsApp.
                    </p>
                  </motion.form>
                )}

                {/* ===== SENDING ===== */}
                {step === 'sending' && (
                  <motion.div
                    key="sending"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="min-h-[420px] h-full flex flex-col items-center justify-center text-center p-8"
                  >
                    <div className="relative w-28 h-28 grid place-items-center">
                      <motion.span
                        className="absolute inset-0 rounded-full border-4 border-sky-100"
                        style={{ borderTopColor: BLUE }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                      <motion.span
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity }}
                        className="grid place-items-center w-16 h-16 rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/40"
                      >
                        <TbBrandWhatsapp className="w-9 h-9" />
                      </motion.span>
                    </div>
                    <h4 className="mt-6 text-lg font-black text-slate-900 uppercase tracking-tight">Opening WhatsApp...</h4>
                    <p className="text-xs font-semibold text-slate-500 mt-1">Preparing your appointment request</p>
                    <div className="mt-5 w-48 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div
                        className="h-full"
                        style={{ background: `linear-gradient(90deg, ${BLUE_LIGHT}, ${BLUE})` }}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1.6, ease: 'easeInOut' }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* ===== DONE ===== */}
                {step === 'done' && (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease }}
                    className="p-6 sm:p-8 flex flex-col items-center text-center"
                  >
                    <div className="relative w-24 h-24 grid place-items-center">
                      <motion.span
                        className="absolute inset-0 rounded-full bg-emerald-400/25"
                        animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                      />
                      <svg viewBox="0 0 52 52" className="relative w-24 h-24">
                        <motion.circle
                          cx="26"
                          cy="26"
                          r="23"
                          fill="#10b981"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                          style={{ transformOrigin: 'center' }}
                        />
                        <motion.path
                          d="M15 27 l8 8 l15 -17"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 0.35, duration: 0.5 }}
                        />
                      </svg>
                    </div>

                    <h4 className="mt-5 text-2xl font-black uppercase tracking-tight" style={{ color: BLUE_DEEP }}>
                      Request Sent!
                    </h4>

                    <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-black uppercase tracking-wider">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                      </span>
                      Status: Awaiting Confirmation
                    </div>

                    <p className="mt-4 text-sm font-medium text-slate-700 max-w-md leading-relaxed">
                      Your appointment request has been prepared for Dr. Shayan&apos;s team on WhatsApp. Please wait for
                      a confirmation message from us on WhatsApp.
                    </p>
                    <p className="mt-2 text-xs font-bold text-slate-500 max-w-sm">
                      Make sure you tapped <span className="text-emerald-600">Send</span> in WhatsApp so we receive it.
                    </p>

                    <div className="mt-5 w-full max-w-md rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left space-y-2">
                      {[
                        ['Patient', form.name],
                        ['Dentist', dentistName],
                        ['Service', form.service],
                        ['Date', prettyDate],
                        ['Time', form.time],
                        ...(clinic ? [['Clinic', clinic]] : []),
                      ].map(([k, v], i) => (
                        <motion.div
                          key={k}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + i * 0.07 }}
                          className="flex justify-between gap-4 text-xs"
                        >
                          <span className="font-black uppercase tracking-wider text-slate-500">{k}</span>
                          <span className="font-bold text-slate-800 text-right">{v}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full max-w-md">
                      <motion.a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider py-3.5 rounded-xl shadow-lg shadow-emerald-500/30"
                      >
                        <TbBrandWhatsapp className="w-5 h-5" /> Open WhatsApp Again
                      </motion.a>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setOpen(false)}
                        className="flex-1 border-2 border-slate-200 hover:border-[#0477c7] text-slate-700 font-black text-xs uppercase tracking-wider py-3.5 rounded-xl"
                      >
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
   ABOUT SECTION
   ========================================================= */
const About = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const blobY1 = useTransform(scrollYProgress, [0, 1], ['-10%', '25%']);
  const blobY2 = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);

  const areaTicker = [...locations, ...locations, ...locations, ...locations];
  const serviceTicker = [...treatments, ...treatments];

  return (
    <>
      <section
        id="about"
        ref={sectionRef}
        className="py-16 sm:py-24 bg-white relative overflow-hidden text-slate-800 font-sans"
      >
        {/* BACKGROUND */}
        <motion.div
          style={{ y: blobY1, backgroundColor: `${BLUE}1f` }}
          className="absolute -top-20 -right-24 w-[480px] h-[480px] rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          style={{ y: blobY2, backgroundColor: `${BLUE_LIGHT}1a` }}
          className="absolute -bottom-24 -left-24 w-[460px] h-[460px] rounded-full blur-3xl pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-70"
          style={{
            backgroundImage: `radial-gradient(${BLUE}18 1px, transparent 1px)`,
            backgroundSize: '26px 26px',
          }}
        />
        {/* floating rings */}
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border pointer-events-none hidden md:block"
            style={{
              borderColor: `${BLUE}30`,
              width: 110 + i * 70,
              height: 110 + i * 70,
              top: `${8 + i * 40}%`,
              left: `${3 + i * 88}%`,
            }}
            animate={{ y: [0, -22, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 11 + i * 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
          {/* ============ 1. BRAND BLOCK ============ */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease }}
            className="grid lg:grid-cols-12 rounded-[2rem] overflow-hidden shadow-2xl border bg-white"
            style={{ borderColor: `${BLUE}30`, boxShadow: `0 30px 80px -30px ${BLUE}66` }}
          >
            {/* Left blue panel */}
            <SpotCard
              className="lg:col-span-4 text-white"
              glow="rgba(255,255,255,0.22)"
              size={340}
              style={{ background: `linear-gradient(155deg, ${BLUE_DEEP} 0%, ${BLUE_DARK} 50%, ${BLUE} 120%)` }}
              innerClassName="p-6 sm:p-7 h-full flex flex-col items-center justify-center text-center"
            >
              <motion.div
                className="absolute -top-24 -left-20 w-72 h-72 rounded-full blur-3xl pointer-events-none bg-sky-300/40"
                animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />

              {/* Dr image with rotating ring */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 120, damping: 14 }}
                className="relative w-32 h-32 rounded-[1.6rem] overflow-hidden"
              >
                <motion.div
                  className="absolute -inset-[100%]"
                  style={{ background: 'conic-gradient(from 0deg, transparent 0 60%, #7cc4f2 80%, #ffffff 100%)' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                />
                <div className="absolute inset-[3px] rounded-[calc(1.6rem-3px)] bg-white grid place-items-center p-2 overflow-hidden">
                  <img
                    src={DR_IMAGE}
                    alt="Dr. Shayan Ahmed"
                    className="max-h-full max-w-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      if (e.currentTarget.nextSibling) e.currentTarget.nextSibling.style.display = 'flex';
                    }}
                  />
                  <span
                    className="hidden w-full h-full items-center justify-center font-black text-xs uppercase tracking-widest text-center"
                    style={{ color: BLUE }}
                  >
                    Dr. Shayan
                  </span>
                </div>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-4 text-xl sm:text-2xl font-black tracking-tight"
              >
                Dr. Shayan Ahmed
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[10.5px] font-black uppercase tracking-wider"
                style={{ color: BLUE_DARK }}
              >
                <TbCertificate className="w-4 h-4 shrink-0" />
                BDS • RDS • Consultant Orthodontist • Dental Surgeon
              </motion.div>

              {/* Stats */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 w-full">
                {[
                  { to: 5, suffix: '', label: 'Clinics' },
                  { to: 10, suffix: '+', label: 'Treatments' },
                  { to: 12, suffix: 'h', label: 'Open Daily' },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.12, duration: 0.6, ease }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl bg-white/15 border border-white/25 backdrop-blur-md py-3 px-1.5"
                  >
                    <p className="text-2xl font-black leading-none text-white">
                      <Counter to={s.to} suffix={s.suffix} />
                    </p>
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-sky-100 mt-1.5">{s.label}</p>
                  </motion.div>
                ))}
              </div>
            </SpotCard>

            {/* ===== Right content ===== */}
            <div className="lg:col-span-8 relative overflow-hidden bg-white min-h-[300px]">
              <motion.img
                src="/herosec.jpeg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-right"
                initial={{ scale: 1.1 }}
                animate={{ scale: [1.02, 1.12] }}
                transition={{ duration: 18, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              />
              {/* desktop: white fades into the image on the right */}
              <div
                className="absolute inset-0 hidden lg:block"
                style={{
                  background:
                    'linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.97) 38%, rgba(255,255,255,0.65) 58%, rgba(255,255,255,0.08) 78%, rgba(255,255,255,0) 100%)',
                }}
              />
              {/* mobile: soft overlay so text stays readable */}
              <div className="absolute inset-0 lg:hidden bg-white/90" />

              <motion.div
                className="absolute -top-16 left-1/3 w-56 h-56 rounded-full blur-3xl pointer-events-none"
                style={{ backgroundColor: `${BLUE}26` }}
                animate={{ x: [0, -30, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full border-2 border-dashed border-white/60 pointer-events-none hidden lg:block"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              />

              {/* hours chip (solid blue = readable) */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.7, ease }}
                className="hidden lg:block absolute top-5 right-5 z-20"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-2xl shadow-xl text-white"
                  style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})`, boxShadow: `0 14px 30px -10px ${BLUE}99` }}
                >
                  <span className="grid place-items-center w-8 h-8 rounded-full bg-white" style={{ color: BLUE }}>
                    <TbClock className="w-5 h-5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[11px] font-black uppercase">Sat - Thu · 10AM - 10PM</span>
                    <span className="block text-[10px] font-bold text-sky-100">Friday Closed</span>
                  </span>
                </motion.div>
              </motion.div>

              {/* text content */}
              <div className="relative z-10 p-6 sm:p-8 lg:p-9 text-center lg:text-left space-y-3.5 lg:max-w-[62%] h-full flex flex-col justify-center">
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative self-center lg:self-start inline-flex items-center gap-1.5 overflow-hidden text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full border"
                  style={{ background: BLUE_SOFT, color: BLUE_DARK, borderColor: `${BLUE}40` }}
                >
                  <motion.span
                    className="absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white to-transparent"
                    animate={{ x: ['-150%', '600%'] }}
                    transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                  />
                  <TbSparkles className="relative w-3.5 h-3.5" />
                  <span className="relative">About Our Dental Clinics</span>
                </motion.span>

                <h2
                  className="text-2xl sm:text-3xl lg:text-[2.3rem] font-black tracking-tight leading-[1.1]"
                  style={{ color: BLUE_DEEP }}
                >
                  <Words text="Personalized Dental Care" />
                  <br className="hidden sm:inline" />
                  <Words text="Across Karachi" accent delay={0.25} />
                </h2>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.4, ease }}
                  style={{ originX: 0, background: `linear-gradient(90deg, ${BLUE}, transparent)` }}
                  className="h-1 w-20 rounded-full mx-auto lg:mx-0"
                />

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="text-slate-800 text-[13px] sm:text-sm font-semibold leading-relaxed"
                >
                  At our dental clinics, we focus on providing comfortable, professional, and personalized dental care
                  for patients across Karachi. From routine consultations and preventive care to orthodontic treatments
                  and advanced procedures, our goal is to make quality dental care accessible for local families.
                </motion.p>

                {/* services ticker */}
                <div
                  className="relative overflow-hidden rounded-full border bg-white"
                  style={{
                    borderColor: `${BLUE}30`,
                    WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
                    maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
                  }}
                >
                  <motion.div
                    className="flex w-max items-center gap-6 py-2 pr-6"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  >
                    {serviceTicker.map((t, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-slate-800 whitespace-nowrap"
                      >
                        <TbStethoscope className="w-3.5 h-3.5" style={{ color: BLUE }} />
                        {t}
                      </span>
                    ))}
                  </motion.div>
                </div>

                {/* CTAs */}
                <div className="pt-1 flex flex-wrap justify-center lg:justify-start gap-3">
                  <motion.button
                    type="button"
                    onClick={() => openBooking()}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})`, boxShadow: `0 14px 30px -10px ${BLUE}aa` }}
                    className="relative overflow-hidden text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl flex items-center gap-2"
                  >
                    <motion.span
                      className="absolute inset-y-0 w-12 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      animate={{ x: ['-200%', '600%'] }}
                      transition={{ duration: 1.7, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
                    />
                    <TbCalendarPlus className="relative w-5 h-5" />
                    <span className="relative">Book Consultation</span>
                    <motion.span className="relative" animate={{ x: [0, 4, 0] }} transition={{ duration: 1.3, repeat: Infinity }}>
                      <TbArrowRight className="w-4 h-4" />
                    </motion.span>
                  </motion.button>

                  <motion.a
                    href="tel:03432968466"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="bg-white border-2 text-slate-800 font-bold text-xs px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2 hover:border-[#0477c7]"
                    style={{ borderColor: `${BLUE}40` }}
                  >
                    <motion.span
                      animate={{ rotate: [0, -14, 14, -10, 10, 0] }}
                      transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2.8 }}
                    >
                      <TbPhone className="w-5 h-5" style={{ color: BLUE }} />
                    </motion.span>
                    <span>0343-2968466</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ============ 2. LOCATIONS (blue animated panel) ============ */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease }}
            className="relative rounded-[2rem] overflow-hidden text-white shadow-2xl"
            style={{
              background: `linear-gradient(160deg, ${BLUE} 0%, ${BLUE_DARK} 55%, ${BLUE_DEEP} 100%)`,
              boxShadow: `0 30px 80px -30px ${BLUE}99`,
            }}
          >
            {/* panel background effects */}
            <motion.div
              className="absolute -top-28 -left-20 w-96 h-96 rounded-full blur-3xl bg-sky-200/30 pointer-events-none"
              animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full blur-3xl bg-white/15 pointer-events-none"
              animate={{ x: [0, -50, 0], y: [0, -40, 0], scale: [1.1, 0.9, 1.1] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div
              className="absolute inset-0 opacity-50 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
                maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
              }}
            />
            {/* floating particles */}
            {particles.map((p, i) => (
              <motion.span
                key={i}
                className="absolute bottom-0 rounded-full bg-white/70 pointer-events-none"
                style={{ left: p.l, width: p.s, height: p.s }}
                animate={{ y: [0, -520], opacity: [0, 0.9, 0] }}
                transition={{ duration: p.d, repeat: Infinity, ease: 'easeOut', delay: p.delay }}
              />
            ))}

            <div className="relative z-10 px-6 pt-8 pb-8 sm:px-10 sm:pt-10 lg:px-12 space-y-7">
              {/* Header */}
              <div className="text-center max-w-2xl mx-auto">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-white bg-white/15 border border-white/30 px-3.5 py-1.5 rounded-full"
                >
                  <TbSparkles className="w-3.5 h-3.5" /> 5 Branches
                </motion.span>

                {/* ===== DR IMAGE (compact, bottom fades smoothly, no gap) ===== */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.6, y: 40 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.1, ease }}
                  className="relative mx-auto mt-4 w-60 h-60 sm:w-72 sm:h-72"
                >
                  {/* pulsing glow */}
                  <motion.span
                    className="absolute inset-6 rounded-full blur-3xl bg-white/40"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  {/* radar rings */}
                  <div className="absolute inset-0 grid place-items-center pointer-events-none">
                    {[0, 1, 2].map((r) => (
                      <motion.span
                        key={r}
                        className="absolute w-3/4 h-3/4 rounded-full border border-white/50"
                        animate={{ scale: [0.7, 1.3], opacity: [0.7, 0] }}
                        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeOut', delay: r * 1.2 }}
                      />
                    ))}
                  </div>

                  {/* rotating dashed ring */}
                  <motion.span
                    className="absolute inset-2 rounded-full border-2 border-dashed border-white/40 pointer-events-none"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  />

                  {/* orbiting dots */}
                  <motion.div
                    className="absolute inset-2 pointer-events-none"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                  >
                    <span className="absolute top-0 left-1/2 -ml-1.5 w-3 h-3 rounded-full bg-white shadow-[0_0_14px_4px_rgba(255,255,255,0.7)]" />
                    <span className="absolute bottom-6 right-2 w-2 h-2 rounded-full bg-sky-200 shadow-[0_0_10px_3px_rgba(186,230,253,0.7)]" />
                  </motion.div>

                  {/* the image (bottom edge fades out so there is no hard cut) */}
                  <motion.img
                    src={DR_IMAGE}
                    alt="Dr. Shayan"
                    className="relative z-10 w-full h-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.35)]"
                    style={{
                      WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)',
                      maskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)',
                    }}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </motion.div>

                {/* name tag overlaps image bottom = no empty gap */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="relative z-20 -mt-5 inline-flex items-center gap-2 bg-white rounded-full pl-2 pr-4 py-1.5 shadow-xl"
                >
                  <span className="grid place-items-center w-7 h-7 rounded-full text-white" style={{ background: BLUE }}>
                    <TbStethoscope className="w-4 h-4" />
                  </span>
                  <span className="text-left leading-tight">
                    <span className="block text-xs font-black" style={{ color: BLUE_DEEP }}>
                      Dr. Shayan Ahmed
                    </span>
                    <span className="block text-[10px] font-bold text-slate-600">Consultant Orthodontist</span>
                  </span>
                </motion.div>

                <h3
                  className="mt-5 text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.08] text-white"
                  style={{ textShadow: '0 2px 18px rgba(2,64,109,0.45)' }}
                >
                  <Words text="Our Clinic Locations" />
                  <br />
                  <Words text="Across Karachi" accent light delay={0.2} />
                </h3>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5, ease }}
                  className="mt-4 h-1 w-32 rounded-full bg-gradient-to-r from-transparent via-white to-transparent mx-auto"
                />

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  className="mt-4 text-white text-sm sm:text-base font-semibold leading-relaxed"
                >
                  Choose our nearest branch and contact us to confirm available timings before your visit.
                </motion.p>

                <p className="md:hidden mt-3 text-xs font-bold text-sky-100 flex items-center justify-center gap-1">
                  Swipe to see all
                  <motion.span animate={{ x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
                    <TbArrowRight className="w-3.5 h-3.5" />
                  </motion.span>
                </p>
              </div>

              {/* Area ticker (branch logo + area) */}
              <div className="relative overflow-hidden rounded-full border border-white/25 bg-white/10 backdrop-blur-md">
                <motion.div
                  className="flex w-max items-center gap-8 py-2.5 pr-8"
                  animate={{ x: ['0%', '-50%'] }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                >
                  {[...areaTicker, ...areaTicker].map((l, i) => (
                    <span
                      key={i}
                      className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white whitespace-nowrap"
                    >
                      {l.image ? (
                        <img
                          src={l.image}
                          alt={l.name}
                          className="w-6 h-6 shrink-0 rounded-full bg-white object-contain p-[1px] border border-white/70"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <TbMapPin className="w-4 h-4 text-sky-200" />
                      )}
                      {l.tag}
                    </span>
                  ))}
                </motion.div>
              </div>

              {/* Cards */}
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
                className="flex md:grid md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory py-4 -mx-6 px-6 sm:-mx-10 sm:px-10 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {locations.map((loc, idx) => (
                  <BranchCard key={loc.id} loc={loc} idx={idx} span={lgSpans[idx]} />
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* ============ 3. CONTACT STRIP ============ */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease }}
            className="relative rounded-[1.75rem] p-[2px] overflow-hidden shadow-2xl"
            style={{ boxShadow: `0 30px 70px -30px ${BLUE}88` }}
          >
            <motion.div
              className="absolute -inset-[100%]"
              style={{ background: `conic-gradient(from 0deg, transparent 0 65%, ${BLUE_LIGHT} 82%, #ffffff 100%)` }}
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            />

            <SpotCard
              className="rounded-[calc(1.75rem-2px)] text-white"
              glow="rgba(255,255,255,0.2)"
              size={420}
              style={{ background: `linear-gradient(135deg, ${BLUE_DARK} 0%, ${BLUE} 100%)` }}
              innerClassName="p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-7"
            >
              <motion.div
                className="absolute -top-20 -right-10 w-72 h-72 rounded-full blur-3xl bg-white/20 pointer-events-none"
                animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              <div className="relative space-y-2 text-center lg:text-left max-w-lg">
                <h4 className="text-xl sm:text-3xl font-black tracking-tight leading-tight">
                  Have a Dental Concern? <span className="text-sky-100 underline decoration-white/50 underline-offset-4">Let&apos;s Talk.</span>
                </h4>
                <p className="text-white text-sm font-medium leading-relaxed">
                  Get expert advice on braces, aligners, implants, root canals, or general dental care from our team.
                </p>
              </div>

              <div className="relative flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
                <motion.button
                  type="button"
                  onClick={() => openBooking()}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden w-full sm:w-auto justify-center bg-white font-black text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl flex items-center gap-2 shadow-xl shadow-black/20"
                  style={{ color: BLUE_DARK }}
                >
                  <motion.span
                    className="absolute inset-0 rounded-xl border-2"
                    style={{ borderColor: BLUE_LIGHT }}
                    animate={{ opacity: [0.6, 0], scale: [1, 1.15] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <TbCalendarPlus className="relative w-5 h-5" />
                  <span className="relative">Book Appointment</span>
                </motion.button>

                <motion.a
                  href={waLink('Hello Dr. Shayan, I would like to book a consultation.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto justify-center bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs px-5 py-3.5 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-900/20"
                >
                  <TbBrandWhatsapp className="w-5 h-5 shrink-0" />
                  <span>{WHATSAPP_DISPLAY}</span>
                </motion.a>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <motion.a
                    href="mailto:drshayanahmed715@gmail.com"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 sm:flex-none justify-center bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-bold text-xs px-4 py-3.5 rounded-xl flex items-center gap-2 border border-white/30 transition-colors"
                  >
                    <TbMail className="w-5 h-5 shrink-0" />
                    <span>Email</span>
                  </motion.a>
                  <motion.a
                    href="https://instagram.com/drshayandentalclinic"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    whileHover={{ y: -3, rotate: -6 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3.5 bg-white/15 hover:bg-white hover:text-[#0477c7] rounded-xl text-white border border-white/30 transition-colors"
                  >
                    <TbBrandInstagram className="w-5 h-5" />
                  </motion.a>
                  <motion.a
                    href="https://www.facebook.com/shayan.ahmed.581161"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    whileHover={{ y: -3, rotate: 6 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3.5 bg-white/15 hover:bg-white hover:text-[#0477c7] rounded-xl text-white border border-white/30 transition-colors"
                  >
                    <TbBrandFacebook className="w-5 h-5" />
                  </motion.a>
                </div>
              </div>
            </SpotCard>
          </motion.div>
        </div>
      </section>

      {/* Booking modal (portal ke zariye body mein render hota hai) */}
      <BookingModal />
    </>
  );
};

export default About;