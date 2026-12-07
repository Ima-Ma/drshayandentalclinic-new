import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TbDental,
  TbSparkles,
  TbShieldCheck,
  TbShield,
  TbArrowRight,
  TbStethoscope,
  TbHeartHandshake,
  TbMicroscope,
  TbVaccine,
  TbMoodKid,
  TbChevronLeft,
  TbChevronRight,
} from 'react-icons/tb';

const BLUE = '#0477c7';
const BLUE_DARK = '#035a98';
const BLUE_DEEP = '#02406d';
const BLUE_LIGHT = '#38a8ee';
const BLUE_SOFT = '#e8f3fb';
const ease = [0.22, 1, 0.36, 1];

const serviceList = [
  {
    id: 'consultation',
    title: 'Dental Consultation',
    subtitle: 'Personalized Oral Checkups',
    desc: 'Discuss your dental health concerns with Dr. Shayan Ahmed and our specialist dental team to get a clear treatment plan.',
    icon: TbStethoscope,
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'orthodontics-braces',
    title: 'Orthodontics & Braces',
    subtitle: 'Teeth Straightening & Alignment',
    desc: 'Advanced metal and ceramic braces provided by our team to correct misaligned teeth and bite issues.',
    icon: TbDental,
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'clear-aligners',
    title: 'Clear Aligners',
    subtitle: 'Invisible Dental Aligners',
    desc: 'Custom-fitted, removable clear aligners designed for discreet, comfortable smile transformations.',
    icon: TbSparkles,
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'root-canal-treatment',
    title: 'Painless Root Canal (RCT)',
    subtitle: 'Tooth Preservation Care',
    desc: 'Modern endodontic treatment to eliminate tooth pain, clear infection, and preserve natural teeth.',
    icon: TbShield,
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'crowns-bridges',
    title: 'Crowns & Bridges',
    subtitle: 'Restorative Dental Solutions',
    desc: 'High-grade dental crowns and multi-unit bridges engineered to restore full chewing function and aesthetics.',
    icon: TbShieldCheck,
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'scaling-polishing',
    title: 'Teeth Scaling & Polishing',
    subtitle: 'Deep Oral Hygiene',
    desc: 'Thorough ultrasonic dental cleaning to remove plaque, tartar, and stubborn surface stains.',
    icon: TbSparkles,
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dental-implants',
    title: 'Permanent Dental Implants',
    subtitle: 'Missing Tooth Replacement',
    desc: 'Long-lasting titanium implants placed by qualified dental surgeons to permanently replace missing teeth.',
    icon: TbDental,
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'zirconia-crowns',
    title: 'Zirconia Crowns',
    subtitle: 'Natural Aesthetic Caps',
    desc: 'Ultra-durable, tooth-colored zirconia caps crafted for seamless natural appearance and maximum strength.',
    icon: TbShieldCheck,
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'extraction',
    title: 'Painless Tooth Extractions',
    subtitle: 'Safe Dental Removals',
    desc: 'Gentle removal of decayed, damaged, or overcrowded teeth under expert local anesthesia.',
    icon: TbStethoscope,
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'surgical-extractions',
    title: 'Surgical Extractions & Wisdom Tooth',
    subtitle: 'Advanced Oral Surgery',
    desc: 'Specialized surgical procedures for impacted wisdom teeth and complex root removals.',
    icon: TbMicroscope,
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'pediatric-dentistry',
    title: 'Pediatrics Dentistry',
    subtitle: "Children's Dental Care",
    desc: 'Kid-friendly dental care procedures tailored specifically to build healthy childhood oral habits.',
    icon: TbMoodKid,
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'c-implants',
    title: 'C-Implants & TADs',
    subtitle: 'Anchorage Orthodontics',
    desc: 'Specialized mini-implants and temporary anchorage devices (TADs) for precision orthodontic movement.',
    icon: TbVaccine,
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=600&q=80',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease } },
};
const cardVariant = {
  hidden: { opacity: 0, y: 60, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease } },
};

const Services = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [progress, setProgress] = useState(0);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 5);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    const max = scrollWidth - clientWidth;
    setProgress(max > 0 ? scrollLeft / max : 0);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <section id="treatments" className="relative w-full py-14 lg:py-24 bg-white overflow-hidden font-sans">
      {/* ===== animated background ===== */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-28 -left-28 w-[26rem] h-[26rem] rounded-full blur-3xl"
          style={{ background: BLUE, opacity: 0.1 }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-32 -right-28 w-[28rem] h-[28rem] rounded-full blur-3xl"
          style={{ background: BLUE_LIGHT, opacity: 0.12 }}
          animate={{ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `radial-gradient(${BLUE}22 1px, transparent 1px)`,
            backgroundSize: '26px 26px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border hidden md:block"
            style={{
              borderColor: `${BLUE}30`,
              width: 110 + i * 70,
              height: 110 + i * 70,
              top: `${6 + i * 52}%`,
              right: `${4 + i * 70}%`,
            }}
            animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 11 + i * 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* ===== Section Header ===== */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-6"
        >
          <div className="max-w-3xl space-y-3 text-left">
            <motion.div
              variants={item}
              className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border overflow-hidden"
              style={{ background: BLUE_SOFT, borderColor: `${BLUE}40` }}
            >
              <motion.span
                className="absolute inset-y-0 w-10 -skew-x-12 bg-white/80"
                animate={{ left: ['-20%', '120%'] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
              />
              <motion.span
                className="relative"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <TbStethoscope className="w-4 h-4" style={{ color: BLUE }} />
              </motion.span>
              <span
                className="relative text-[10px] sm:text-xs font-black uppercase tracking-wider"
                style={{ color: BLUE_DARK }}
              >
                Comprehensive Oral Healthcare Services • Karachi, PK
              </span>
            </motion.div>

            <motion.h2
              variants={item}
              className="text-2xl sm:text-4xl font-black tracking-tight leading-tight"
              style={{ color: BLUE_DEEP }}
            >
              Advanced Dental Treatments &{' '}
              <span
                className="relative inline-block bg-clip-text"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${BLUE}, ${BLUE_LIGHT}, ${BLUE_DARK}, ${BLUE})`,
                  backgroundSize: '250% 100%',
                  WebkitTextFillColor: 'transparent',
                  color: BLUE,
                  animation: 'servicesShine 5s linear infinite',
                }}
              >
                Orthodontic Care in Karachi
                <motion.span
                  className="absolute left-0 -bottom-1 h-[3px] rounded-full"
                  style={{ background: BLUE }}
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.9, ease: 'easeOut' }}
                />
              </span>
            </motion.h2>

            <motion.p variants={item} className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium max-w-2xl">
              Our team of experienced dental surgeons, along with Dr. Shayan Ahmed, provides comprehensive oral
              healthcare across Karachi. From braces and clear aligners to dental implants, RCTs, crowns, scaling, and
              pediatric care, we offer complete dental solutions under one roof.
            </motion.p>
          </div>

          {/* Slider Controls */}
          <motion.div variants={item} className="flex items-center gap-3 shrink-0">
            {[
              { dir: 'left', Icon: TbChevronLeft, can: canScrollLeft, label: 'Previous Slide' },
              { dir: 'right', Icon: TbChevronRight, can: canScrollRight, label: 'Next Slide' },
            ].map(({ dir, Icon, can, label }) => (
              <motion.button
                key={dir}
                onClick={() => handleScroll(dir)}
                disabled={!can}
                aria-label={label}
                whileHover={can ? { scale: 1.1 } : {}}
                whileTap={can ? { scale: 0.9 } : {}}
                className={`p-3 rounded-full border-2 transition-colors ${
                  can ? 'text-white shadow-lg' : 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed'
                }`}
                style={can ? { background: BLUE, borderColor: BLUE, boxShadow: `0 10px 22px -8px ${BLUE}aa` } : undefined}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* ===== Slider ===== */}
        <motion.div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="flex gap-2.5 sm:gap-6 overflow-x-auto scroll-smooth pt-3 pb-6 px-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {serviceList.map((service, idx) => {
            const ServiceIcon = service.icon;
            return (
              <motion.div
                key={service.id}
                id={service.id}
                variants={cardVariant}
                whileHover={{ y: -10 }}
                className="svc-card relative w-[40vw] min-w-[150px] sm:w-[320px] lg:w-[340px] shrink-0 snap-start bg-white rounded-xl sm:rounded-2xl overflow-hidden flex flex-col justify-between border group"
                style={{ borderColor: `${BLUE}22`, boxShadow: `0 14px 34px -18px ${BLUE}66` }}
              >
                {/* top accent bar grows on hover */}
                <span
                  className="absolute top-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 z-20"
                  style={{ background: `linear-gradient(90deg, ${BLUE}, ${BLUE_LIGHT})` }}
                />

                <div>
                  {/* Image */}
                  <div className="relative h-24 sm:h-44 w-full overflow-hidden bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(to top, ${BLUE_DEEP}99, transparent 60%)` }}
                    />

                    {/* light sweep on hover */}
                    <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 group-hover:opacity-100 group-hover:translate-x-[450%] transition-all duration-1000" />

                    {/* number */}
                    <span className="absolute top-1.5 right-2 text-xl sm:text-3xl font-black text-white/90 drop-shadow">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    {/* icon */}
                    <div className="absolute bottom-1.5 left-1.5 sm:bottom-2.5 sm:left-2.5">
                      <motion.div
                        whileHover={{ rotate: 12, scale: 1.1 }}
                        className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center bg-white shadow-lg"
                        style={{ color: BLUE }}
                      >
                        <ServiceIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-2.5 sm:p-5">
                    <h3
                      className="font-extrabold text-[13px] sm:text-lg leading-tight line-clamp-2 sm:line-clamp-none transition-colors group-hover:text-[#0477c7]"
                      style={{ color: BLUE_DEEP }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider mb-1.5 sm:mb-2 mt-1 truncate"
                      style={{ color: BLUE }}
                    >
                      {service.subtitle}
                    </p>
                    <p className="text-slate-700 text-[11px] sm:text-sm leading-snug sm:leading-relaxed font-medium line-clamp-3">
                      {service.desc}
                    </p>
                  </div>
                </div>

                {/* Action */}
                <div className="p-2.5 sm:p-5 pt-0">
                  <motion.a
                    href={`https://wa.me/923432968466?text=${encodeURIComponent(
                      `Hello, I would like to book a consultation regarding ${service.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.96 }}
                    className="svc-btn relative overflow-hidden w-full py-2 sm:py-2.5 rounded-lg border-2 text-[11px] sm:text-xs font-black flex items-center justify-center gap-1.5 uppercase tracking-wider transition-colors"
                    style={{ color: BLUE_DARK, borderColor: `${BLUE}55` }}
                  >
                    <span className="relative">Book</span>
                    <motion.span
                      className="relative"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.3, repeat: Infinity }}
                    >
                      <TbArrowRight className="w-3.5 h-3.5" />
                    </motion.span>
                  </motion.a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* scroll progress */}
        <div className="mt-1 mx-auto max-w-xs h-1.5 rounded-full overflow-hidden" style={{ background: `${BLUE}1f` }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${BLUE_LIGHT}, ${BLUE})` }}
            animate={{ width: `${Math.max(progress * 100, 8)}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          />
        </div>

        {/* ===== Bottom CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease }}
          className="mt-12 sm:mt-16 relative rounded-3xl overflow-hidden text-white"
          style={{
            background: `linear-gradient(120deg, ${BLUE_DEEP} 0%, ${BLUE_DARK} 45%, ${BLUE} 100%)`,
            boxShadow: `0 30px 70px -28px ${BLUE}99`,
          }}
        >
          <motion.span
            className="absolute -top-16 -right-10 w-64 h-64 rounded-full blur-3xl bg-white/20 pointer-events-none"
            animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          {/* rotating ring */}
          <motion.span
            className="absolute -bottom-20 -left-16 w-56 h-56 rounded-full border-2 border-dashed border-white/30 pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />

          <div className="relative p-6 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="hidden sm:grid relative place-items-center w-14 h-14 rounded-2xl bg-white shrink-0" style={{ color: BLUE }}>
                <motion.span
                  className="absolute inset-0 rounded-2xl border-2 border-white"
                  animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.6, repeat: Infinity }}>
                  <TbHeartHandshake className="w-7 h-7" />
                </motion.span>
              </div>
              <div>
                <h3 className="text-lg sm:text-2xl font-black tracking-tight">
                  Not Sure Which Dental Treatment You Need?
                </h3>
                <p className="text-white text-xs sm:text-sm font-medium mt-1 max-w-xl leading-relaxed">
                  Connect with our clinical team or Dr. Shayan Ahmed directly on WhatsApp for guidance on your dental
                  health.
                </p>
              </div>
            </div>

            <motion.a
              href={`https://wa.me/923432968466?text=${encodeURIComponent('Hello, I would like to book a dental consultation.')}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden bg-white font-black px-6 py-3.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-black/20 shrink-0 uppercase tracking-wider"
              style={{ color: BLUE_DARK }}
            >
              <motion.span
                className="absolute inset-y-0 w-12 -skew-x-12 bg-gradient-to-r from-transparent via-sky-200/80 to-transparent"
                animate={{ x: ['-200%', '600%'] }}
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
              />
              <span className="relative">Book Consultation</span>
              <motion.span className="relative" animate={{ x: [0, 5, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
                <TbArrowRight className="w-4 h-4" />
              </motion.span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes servicesShine {
          0% { background-position: 0% 50%; }
          100% { background-position: 250% 50%; }
        }
        .svc-card:hover {
          border-color: ${BLUE}88 !important;
          box-shadow: 0 26px 50px -20px ${BLUE}99 !important;
        }
        .svc-btn:hover {
          background: ${BLUE};
          color: #ffffff !important;
          border-color: ${BLUE} !important;
        }
      `}</style>
    </section>
  );
};

export default Services;