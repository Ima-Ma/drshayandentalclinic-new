import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  TbCalendar,
  TbChevronDown,
  TbPhone,
  TbMail,
  TbClock,
  TbMapPin,
  TbMenu2,
  TbX,
  TbSparkles,
  TbStethoscope,
  TbHome,
  TbInfoCircle,
  TbAddressBook,
  TbArrowRight,
} from 'react-icons/tb';

const BLUE = '#0477c7';
const BLUE_DARK = '#035a98';
const BLUE_DEEP = '#02406d';
const BLUE_LIGHT = '#38a8ee';
const BLUE_SOFT = '#e8f3fb';
const ease = [0.22, 1, 0.36, 1];

const whatsappPhone = '923432968466';
const defaultMessage = encodeURIComponent('Hello Dr. Shayan, I would like to book an appointment for a consultation.');
const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${defaultMessage}`;

const treatments = [
  'Consultation',
  'Orthodontics / Braces',
  'Aligners',
  'Root Canal Treatment',
  'Crown and Bridges',
  'Scaling & Polishing',
  'Implants',
  'Zirconia Crowns',
  'Extraction',
  'Surgical Extractions',
  'Padiatric Dentistry',
  'C-Implants',
];

const locations = [
  {
    id: 'dsdw-orangi',
    name: 'DSDW Dental Clinic',
    area: 'Orangi Town',
    address: '14/A 1st Floor, LS-38, Near Meezan Bank, Sector 14, Orangi Town, Karachi, 75800',
  },
  {
    id: 'khans-north-nazimabad',
    name: "Khan's Dental & ENT Practice",
    area: 'North Nazimabad (Block M)',
    address: 'Shop # A1-2, Block M, North Nazimabad Town, Karachi, 74700, Pakistan',
  },
  {
    id: 'altamash-baldia',
    name: 'The Altamash Dental Clinic',
    area: 'Baldia (Shah Faisal Colony)',
    address: 'WX8C+H5Q, Shah Faisal Colony, Baldia, Karachi',
  },
  {
    id: 'face-art-north-nazimabad',
    name: 'Face Art Dental & Aesthetic Clinic',
    area: 'North Nazimabad (Block N)',
    address: 'Shop No. 1, Plot, Block N, North Nazimabad Town, Karachi, 74600',
  },
  {
    id: 'hamza-baldia',
    name: 'Hamza Dental Clinic Care',
    area: 'Baldia Town (Sector 5-J)',
    address: 'Plot 741, Street 32, Sector 5-J, Sector 5, Baldia Town, Karachi, Pakistan',
  },
];

const offerText = '25% OFF On Clear Aligners & Whitening Packages This Month';

/* ---------- Desktop nav item: sliding pill + animated dropdown ---------- */
function NavItem({ id, href, icon: Icon, label, hovered, setHovered, active, chevron, panelClass = '', children }) {
  const isOpen = hovered === id;

  return (
    <div className="relative" onMouseEnter={() => setHovered(id)} onMouseLeave={() => setHovered(null)}>
      <a
        href={href}
        className="relative flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors"
        style={{ color: active || isOpen ? BLUE : '#334155' }}
      >
        {isOpen && (
          <motion.span
            layoutId="nav-pill"
            className="absolute inset-0 rounded-full border"
            style={{ background: BLUE_SOFT, borderColor: `${BLUE}30` }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
          />
        )}
        <Icon className="relative w-4 h-4" style={{ color: BLUE }} />
        <span className="relative">{label}</span>
        {chevron && (
          <TbChevronDown
            className={`relative w-3.5 h-3.5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          />
        )}
        {active && (
          <motion.span
            layoutId="nav-active-bar"
            className="absolute -bottom-0.5 left-4 right-4 h-[3px] rounded-full"
            style={{ background: `linear-gradient(90deg, ${BLUE}, ${BLUE_LIGHT})` }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
      </a>

      <AnimatePresence>
        {isOpen && children && (
          <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 ${panelClass}`}>
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease }}
              className="bg-white rounded-2xl overflow-hidden border"
              style={{ borderColor: `${BLUE}25`, boxShadow: `0 30px 60px -20px ${BLUE}55` }}
            >
              <motion.div
                className="h-1"
                style={{
                  background: `linear-gradient(90deg, ${BLUE_DEEP}, ${BLUE}, ${BLUE_LIGHT}, ${BLUE})`,
                  backgroundSize: '200% 100%',
                }}
                animate={{ backgroundPosition: ['0% 0%', '200% 0%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              />
              {children}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [treatmentDropdownOpen, setTreatmentDropdownOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  /* scroll + simple scroll-spy */
  useEffect(() => {
    const ids = ['home', 'about', 'treatments', 'locations'];
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = 'home';
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      });
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* lock body scroll when mobile drawer open */
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const closeMobile = () => setMobileMenuOpen(false);

  const drawerItem = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.45, ease } },
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
        className="w-full font-sans sticky top-0 z-50"
      >
        {/* Scroll progress bar */}
        <motion.div
          style={{
            scaleX: progress,
            background: `linear-gradient(90deg, ${BLUE_LIGHT}, ${BLUE}, ${BLUE_DEEP})`,
          }}
          className="absolute top-0 left-0 right-0 h-[3px] origin-left z-[60]"
        />

        {/* 1. TOP UTILITY BAR (collapses on scroll) */}
        <motion.div
          animate={{ height: scrolled ? 0 : 'auto', opacity: scrolled ? 0 : 1 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          style={{ background: `linear-gradient(90deg, ${BLUE_DEEP}, ${BLUE_DARK}, ${BLUE})` }}
          className="overflow-hidden text-white text-xs"
        >
          <div className="py-2 px-4">
            <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
              <div className="flex items-center flex-wrap gap-x-4 gap-y-1 font-semibold">
                <a href="tel:03432968466" className="flex items-center gap-1.5 hover:text-sky-200 transition-colors">
                  <TbPhone className="w-4 h-4 text-sky-200" />
                  <span>0343-2968466</span>
                </a>
                <span className="hidden sm:inline text-white/40">|</span>
                <a
                  href="mailto:drshayanahmed715@gmail.com"
                  className="hidden sm:flex items-center gap-1.5 hover:text-sky-200 transition-colors"
                >
                  <TbMail className="w-4 h-4 text-sky-200" />
                  <span>drshayanahmed715@gmail.com</span>
                </a>
                <span className="hidden md:inline text-white/40">|</span>
                <span className="hidden md:flex items-center gap-1.5">
                  <TbClock className="w-4 h-4 text-sky-200" />
                  <span>Sat - Thu: 10:00 AM - 10:00 PM (Fri Closed)</span>
                </span>
              </div>

              {/* Offer chip (white = readable) */}
              <div
                className="relative hidden lg:flex items-center gap-2 bg-white px-3.5 py-1 rounded-full text-[11px] font-extrabold overflow-hidden"
                style={{ color: BLUE_DARK }}
              >
                <motion.span
                  className="absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-sky-200/80 to-transparent"
                  animate={{ x: ['-150%', '900%'] }}
                  transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
                />
                <motion.span
                  animate={{ rotate: [0, 180, 360], scale: [1, 1.25, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="relative"
                >
                  <TbSparkles className="w-3.5 h-3.5" style={{ color: BLUE }} />
                </motion.span>
                <span className="relative">{offerText}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. FLOATING ISLAND NAV */}
        <div className="px-3 sm:px-5 pt-2 pb-2">
          <div
            className={`max-w-7xl mx-auto rounded-2xl border transition-all duration-300 ${
              scrolled ? 'bg-white/85 backdrop-blur-xl' : 'bg-white'
            }`}
            style={{
              borderColor: `${BLUE}22`,
              boxShadow: scrolled
                ? `0 18px 40px -16px ${BLUE}66`
                : `0 10px 30px -14px ${BLUE}44`,
            }}
          >
            <div
              className={`px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${
                scrolled ? 'h-14' : 'h-[4.5rem]'
              }`}
            >
              {/* Logo */}
              <motion.a
                href="#home"
                className="flex items-center gap-3"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <img
                  src="./logo.png"
                  alt="Dr. Shayan Dental Clinic"
                  className={`w-auto object-contain transition-all duration-300 ${scrolled ? 'h-9' : 'h-11'}`}
                />
              </motion.a>

              {/* Desktop Links */}
              <nav className="hidden lg:flex items-center gap-1">
                <NavItem
                  id="home"
                  href="#home"
                  icon={TbHome}
                  label="Home"
                  hovered={hovered}
                  setHovered={setHovered}
                  active={activeId === 'home'}
                />
                <NavItem
                  id="about"
                  href="#about"
                  icon={TbInfoCircle}
                  label="About"
                  hovered={hovered}
                  setHovered={setHovered}
                  active={activeId === 'about'}
                />

                <NavItem
                  id="treatments"
                  href="#treatments"
                  icon={TbStethoscope}
                  label="Treatments"
                  chevron
                  hovered={hovered}
                  setHovered={setHovered}
                  active={activeId === 'treatments'}
                  panelClass="w-[520px]"
                >
                  <div className="p-5">
                    <div className="pb-3 mb-3 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider">
                        Our Dental Services
                      </span>
                      <span
                        className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full"
                        style={{ color: BLUE_DARK, background: BLUE_SOFT }}
                      >
                        12 Treatments
                      </span>
                    </div>
                    <motion.div
                      initial="hidden"
                      animate="show"
                      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.03 } } }}
                      className="grid grid-cols-2 gap-1.5"
                    >
                      {treatments.map((item, idx) => (
                        <motion.a
                          key={idx}
                          variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}
                          whileHover={{ x: 4 }}
                          href={`#${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                          className="group flex items-center gap-2.5 p-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-[#e8f3fb] hover:text-[#035a98] transition-colors"
                        >
                          <span
                            className="grid place-items-center w-8 h-8 rounded-lg shrink-0 transition-colors group-hover:bg-[#0477c7]"
                            style={{ background: BLUE_SOFT }}
                          >
                            <TbStethoscope className="w-4 h-4 transition-colors text-[#0477c7] group-hover:text-white" />
                          </span>
                          <span className="truncate">{item}</span>
                        </motion.a>
                      ))}
                    </motion.div>
                  </div>
                </NavItem>

                <NavItem
                  id="locations"
                  href="#locations"
                  icon={TbMapPin}
                  label="Locations"
                  chevron
                  hovered={hovered}
                  setHovered={setHovered}
                  active={activeId === 'locations'}
                  panelClass="w-[360px]"
                >
                  <div className="p-3">
                    <div className="pb-2 mb-2 border-b border-slate-100 px-2">
                      <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider">
                        5 Practice Locations
                      </span>
                    </div>
                    <motion.div
                      initial="hidden"
                      animate="show"
                      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
                      className="space-y-1"
                    >
                      {locations.map((loc) => (
                        <motion.a
                          key={loc.id}
                          variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                          whileHover={{ x: 4 }}
                          href="#locations"
                          className="block p-2.5 rounded-xl hover:bg-[#e8f3fb] transition border border-transparent hover:border-sky-100"
                        >
                          <p className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                            <TbMapPin className="w-4 h-4 flex-shrink-0" style={{ color: BLUE }} />
                            <span>{loc.name}</span>
                          </p>
                          <p className="text-[11px] text-slate-600 normal-case font-medium mt-1 leading-relaxed pl-5">
                            {loc.address}
                          </p>
                        </motion.a>
                      ))}
                    </motion.div>
                  </div>
                </NavItem>

                <NavItem
                  id="contact"
                  href="#locations"
                  icon={TbAddressBook}
                  label="Contact"
                  hovered={hovered}
                  setHovered={setHovered}
                />
              </nav>

              {/* CTA + Mobile trigger */}
              <div className="flex items-center gap-3">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})`,
                    boxShadow: `0 12px 26px -10px ${BLUE}aa`,
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden hidden sm:inline-flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider"
                >
                  <motion.span
                    className="absolute inset-0 rounded-xl border-2 border-white/60"
                    animate={{ opacity: [0.6, 0], scale: [1, 1.15] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <motion.span
                    className="absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{ x: ['-200%', '700%'] }}
                    transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
                  />
                  <motion.span
                    className="relative"
                    animate={{ rotate: [0, -12, 12, -8, 8, 0] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 3 }}
                  >
                    <TbCalendar className="w-4 h-4" />
                  </motion.span>
                  <span className="relative">Book Appointment</span>
                </motion.a>

                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileMenuOpen(true)}
                  className="lg:hidden p-2.5 rounded-xl border transition"
                  style={{ background: BLUE_SOFT, borderColor: `${BLUE}30`, color: BLUE_DARK }}
                  aria-label="Open Navigation Menu"
                >
                  <TbMenu2 className="w-6 h-6" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* 3. MOBILE DRAWER (portal = never clipped by sticky header) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                className="fixed inset-0 z-[90] lg:hidden font-sans"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="absolute inset-0 bg-[#02263f]/60 backdrop-blur-sm" onClick={closeMobile} />

                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.45, ease }}
                  className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-white shadow-2xl flex flex-col overflow-hidden"
                >
                  {/* drawer header */}
                  <div
                    className="relative px-5 py-5 text-white overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${BLUE_DEEP}, ${BLUE_DARK} 55%, ${BLUE})` }}
                  >
                    <motion.span
                      className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15 blur-2xl"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 6, repeat: Infinity }}
                    />
                    <div className="relative flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-sky-100">Dr. Shayan</p>
                        <p className="text-lg font-black leading-tight">Dental & Orthodontic Care</p>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        whileHover={{ rotate: 90 }}
                        onClick={closeMobile}
                        aria-label="Close Navigation Menu"
                        className="grid place-items-center w-10 h-10 rounded-full bg-white text-slate-800 shadow"
                      >
                        <TbX className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>

                  <motion.div
                    initial="hidden"
                    animate="show"
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
                    className="flex-1 overflow-y-auto px-5 py-5 space-y-4"
                  >
                    <nav className="flex flex-col space-y-3 text-sm font-extrabold uppercase tracking-wider text-slate-800">
                      <motion.a
                        variants={drawerItem}
                        href="#home"
                        onClick={closeMobile}
                        className="flex items-center gap-3 p-3 rounded-xl"
                        style={{ background: BLUE_SOFT, color: BLUE_DARK }}
                      >
                        <TbHome className="w-5 h-5" /> Home
                      </motion.a>

                      <motion.a
                        variants={drawerItem}
                        href="#about"
                        onClick={closeMobile}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50"
                      >
                        <TbInfoCircle className="w-5 h-5" style={{ color: BLUE }} /> About
                      </motion.a>

                      {/* Treatments */}
                      <motion.div variants={drawerItem}>
                        <button
                          onClick={() => setTreatmentDropdownOpen(!treatmentDropdownOpen)}
                          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50"
                        >
                          <span className="flex items-center gap-3">
                            <TbStethoscope className="w-5 h-5" style={{ color: BLUE }} /> Treatments
                          </span>
                          <TbChevronDown
                            className={`w-4 h-4 transition-transform ${treatmentDropdownOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        <AnimatePresence>
                          {treatmentDropdownOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-2 ml-5 pl-4 border-l-2 space-y-3 py-1" style={{ borderColor: `${BLUE}40` }}>
                                {treatments.map((item, idx) => (
                                  <a
                                    key={idx}
                                    href={`#${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                                    onClick={closeMobile}
                                    className="block text-[13px] font-semibold text-slate-700 normal-case"
                                  >
                                    {item}
                                  </a>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Locations */}
                      <motion.div variants={drawerItem}>
                        <button
                          onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
                          className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50"
                        >
                          <span className="flex items-center gap-3">
                            <TbMapPin className="w-5 h-5" style={{ color: BLUE }} /> Locations
                          </span>
                          <TbChevronDown
                            className={`w-4 h-4 transition-transform ${locationDropdownOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        <AnimatePresence>
                          {locationDropdownOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-2 ml-5 pl-4 border-l-2 space-y-3 py-1" style={{ borderColor: `${BLUE}40` }}>
                                {locations.map((loc) => (
                                  <div key={loc.id} className="normal-case">
                                    <p className="text-[13px] font-bold text-slate-800">{loc.name}</p>
                                    <p className="text-xs text-slate-600 mt-0.5 font-medium">{loc.address}</p>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <motion.a
                        variants={drawerItem}
                        href="#locations"
                        onClick={closeMobile}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50"
                      >
                        <TbAddressBook className="w-5 h-5" style={{ color: BLUE }} /> Contact
                      </motion.a>
                    </nav>

                    <motion.div variants={drawerItem} className="pt-4 border-t border-slate-100 space-y-3">
                      <div className="text-xs text-slate-600 space-y-1">
                        <p className="flex items-center gap-2 font-bold text-slate-800">
                          <TbClock className="w-4 h-4" style={{ color: BLUE }} /> Timings: 10:00 AM - 10:00 PM
                        </p>
                        <p className="pl-6 text-xs font-medium">Saturday to Thursday (Friday Closed)</p>
                      </div>

                      <a
                        href="tel:03432968466"
                        className="flex items-center gap-2 text-sm font-bold text-slate-800"
                      >
                        <TbPhone className="w-4 h-4" style={{ color: BLUE }} /> 0343-2968466
                      </a>
                    </motion.div>
                  </motion.div>

                  {/* drawer CTA */}
                  <div className="p-5 border-t border-slate-100 bg-white">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMobile}
                      style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})` }}
                      className="w-full flex items-center justify-center gap-2 text-white py-3.5 rounded-xl text-xs font-extrabold uppercase tracking-wider shadow-lg"
                    >
                      <TbCalendar className="w-4 h-4" />
                      <span>Book Appointment</span>
                      <TbArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}