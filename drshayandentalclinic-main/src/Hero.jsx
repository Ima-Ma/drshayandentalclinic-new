import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  animate,
} from 'framer-motion';
import {
  TbArrowRight,
  TbPhone,
  TbMapPin,
  TbClock,
  TbStethoscope,
  TbCheck,
  TbBrandWhatsapp,
  TbSparkles,
  TbChevronDown,
  TbDental,
} from 'react-icons/tb';

const BLUE = '#0477c7';
const BLUE_DARK = '#035a98';
const BLUE_DEEP = '#02406d';
const BLUE_LIGHT = '#38a8ee';
const BLUE_SOFT = '#e8f3fb';
const ease = [0.22, 1, 0.36, 1];

const whatsappPhone = '923432968466';
const defaultMessage = encodeURIComponent('Hello Dr. Shayan, I would like to book a consultation.');
const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${defaultMessage}`;

const services = [
  'Orthodontics & Braces',
  'Clear Aligners',
  'Dental Implants',
  'Root Canal Treatment',
  'Crowns & Bridges',
  'Scaling & Polishing',
  'Padiatric Dentistry',
  'Extractions',
  'Zirconia Crowns',
  'C-Implants',
];

const whyUs = [
  'Advanced Technology',
  'Experienced & Caring Dentist',
  'Personalized Treatment Plans',
  'Comfortable & Friendly Environment',
];

const featured = ['Braces', 'Clear Aligners', 'Dental Implants', 'Root Canal', 'Crowns & Bridges', 'Smile Makeovers'];

const headlineLines = [
  { words: ['Complete', 'Dental', '&'], accent: false },
  { words: ['Orthodontic', 'Care'], accent: false },
  { words: ['in', 'Karachi'], accent: true },
];

/* floating decorative bits */
const floaters = [
  { l: '4%', t: '14%', s: 18, d: 7, Icon: TbSparkles },
  { l: '46%', t: '8%', s: 14, d: 9, Icon: TbDental },
  { l: '92%', t: '30%', s: 20, d: 8, Icon: TbSparkles },
  { l: '40%', t: '78%', s: 16, d: 10, Icon: TbDental },
  { l: '8%', t: '70%', s: 14, d: 8, Icon: TbSparkles },
];

/* ---------- helpers ---------- */
function CountUp({ to, suffix = '' }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const controls = animate(0, to, {
      duration: 2,
      delay: 1,
      ease: 'easeOut',
      onUpdate: (latest) => setV(Math.round(latest)),
    });
    return () => controls.stop();
  }, [to]);
  return (
    <>
      {v}
      {suffix}
    </>
  );
}

/* white glass card with soft tilt */
function GlassCard({ children, className = '', tilt = 6 }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [tilt, -tilt]), { stiffness: 160, damping: 16 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-tilt, tilt]), { stiffness: 160, damping: 16 });

  return (
    <motion.div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        borderColor: `${BLUE}2a`,
        boxShadow: `0 24px 50px -22px ${BLUE}80`,
      }}
      className={`relative rounded-2xl border bg-white/95 backdrop-blur-xl overflow-hidden ${className}`}
    >
      <span
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ background: `linear-gradient(90deg, ${BLUE_DEEP}, ${BLUE}, ${BLUE_LIGHT})` }}
      />
      {children}
    </motion.div>
  );
}

/* ---------- variants ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const wordVariant = {
  hidden: { y: '115%', rotate: 4 },
  show: { y: '0%', rotate: 0, transition: { duration: 0.8, ease } },
};

/* ---------- component ---------- */
export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  /* mouse tilt for the main image frame */
  const fx = useMotionValue(0);
  const fy = useMotionValue(0);
  const frameRX = useSpring(useTransform(fy, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 18 });
  const frameRY = useSpring(useTransform(fx, [-0.5, 0.5], [-4, 4]), { stiffness: 120, damping: 18 });

  return (
    <section
      id="home"
      ref={ref}
      className="relative w-full overflow-hidden font-sans text-slate-800 bg-white"
    >
      {/* ===== BACKGROUND ===== */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 85% 15%, ${BLUE}1f 0%, transparent 55%), radial-gradient(ellipse at 5% 90%, ${BLUE_LIGHT}1f 0%, transparent 50%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `radial-gradient(${BLUE}20 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          }}
        />
        <motion.div
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl"
          style={{ background: BLUE, opacity: 0.12 }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-10 right-0 w-[380px] h-[380px] rounded-full blur-3xl"
          style={{ background: BLUE_LIGHT, opacity: 0.14 }}
          animate={{ x: [0, -50, 0], y: [0, -50, 0], scale: [1.1, 0.9, 1.1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        {floaters.map(({ l, t, s, d, Icon }, i) => (
          <motion.span
            key={i}
            className="absolute hidden sm:block"
            style={{ left: l, top: t, color: BLUE, opacity: 0.35 }}
            animate={{ y: [0, -18, 0], rotate: [0, 20, -20, 0] }}
            transition={{ duration: d, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
          >
            <Icon style={{ width: s, height: s }} />
          </motion.span>
        ))}
      </div>

      {/* ===== CONTENT ===== */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-32 lg:pt-16 lg:pb-36"
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* ---------- LEFT ---------- */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-6 text-left space-y-6"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeUp}>
              <div
                className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-black uppercase tracking-wider overflow-hidden"
                style={{ background: BLUE_SOFT, borderColor: `${BLUE}40`, color: BLUE_DARK }}
              >
                <motion.span
                  className="absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white to-transparent"
                  animate={{ x: ['-150%', '600%'] }}
                  transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                />
                <motion.span
                  className="relative"
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <TbStethoscope className="w-4 h-4" style={{ color: BLUE }} />
                </motion.span>
                <span className="relative">Dental & Orthodontic Care</span>
              </div>
            </motion.div>

            {/* Headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight uppercase leading-[1.05]"
              style={{ color: BLUE_DEEP }}
            >
              {headlineLines.map((line, li) => (
                <motion.span
                  key={li}
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
                  className="block"
                >
                  {line.words.map((w, wi) => (
                    <span key={wi} className="inline-block overflow-hidden align-bottom pb-1 mr-3">
                      <motion.span variants={wordVariant} className="inline-block">
                        {line.accent ? (
                          <motion.span
                            className="inline-block"
                            style={{
                              backgroundImage: `linear-gradient(90deg, ${BLUE}, ${BLUE_LIGHT}, ${BLUE_DARK}, ${BLUE})`,
                              backgroundSize: '200% auto',
                              WebkitBackgroundClip: 'text',
                              backgroundClip: 'text',
                              color: BLUE,
                              WebkitTextFillColor: 'transparent',
                            }}
                            animate={{ backgroundPosition: ['0% 50%', '200% 50%'] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                          >
                            {w}
                          </motion.span>
                        ) : (
                          w
                        )}
                      </motion.span>
                    </span>
                  ))}
                </motion.span>
              ))}
            </h1>

            {/* Animated underline */}
            <motion.div
              variants={{
                hidden: { scaleX: 0 },
                show: { scaleX: 1, transition: { duration: 0.9, ease } },
              }}
              style={{ originX: 0, background: `linear-gradient(90deg, ${BLUE}, ${BLUE_LIGHT}, transparent)` }}
              className="h-1 w-32 rounded-full"
            />

            <motion.p variants={fadeUp} className="text-slate-700 text-sm sm:text-base max-w-xl leading-relaxed font-medium">
              From braces and clear aligners to dental implants, root canal treatment, and cosmetic dentistry, Dr.
              Shayan provides personalized dental care for children and adults across five convenient locations in
              Karachi.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})`,
                  boxShadow: `0 16px 32px -12px ${BLUE}bb`,
                }}
                className="relative overflow-hidden flex items-center gap-2 text-white font-extrabold px-6 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap"
              >
                <motion.span
                  className="absolute inset-0 rounded-xl border-2 border-white/60"
                  animate={{ opacity: [0.6, 0], scale: [1, 1.18] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                />
                <motion.span
                  className="absolute inset-y-0 w-12 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  animate={{ x: ['-200%', '500%'] }}
                  transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
                />
                <span className="relative">Book Consultation</span>
                <motion.span
                  className="relative"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <TbArrowRight className="w-4 h-4" />
                </motion.span>
              </motion.a>

              <motion.a
                href="tel:03432968466"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 bg-white border-2 font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap transition-colors hover:bg-[#e8f3fb]"
                style={{ borderColor: `${BLUE}55`, color: BLUE_DARK }}
              >
                <motion.span
                  animate={{ rotate: [0, -14, 14, -10, 10, 0] }}
                  transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2.5 }}
                >
                  <TbPhone className="w-4 h-4" style={{ color: BLUE }} />
                </motion.span>
                <span>Call 0343-2968466</span>
              </motion.a>
            </motion.div>

            {/* Featured chips */}
            <motion.div variants={fadeUp} className="pt-4 border-t max-w-xl" style={{ borderColor: `${BLUE}22` }}>
              <p className="text-[11px] font-black uppercase tracking-widest mb-2.5" style={{ color: BLUE }}>
                Featured Services
              </p>
              <motion.div
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
                className="flex flex-wrap gap-2 text-xs font-bold"
              >
                {featured.map((c) => (
                  <motion.span
                    key={c}
                    variants={{
                      hidden: { opacity: 0, scale: 0.7, y: 10 },
                      show: { opacity: 1, scale: 1, y: 0 },
                    }}
                    whileHover={{ y: -3, backgroundColor: BLUE, color: '#ffffff' }}
                    className="bg-white border px-3 py-1.5 rounded-lg cursor-default shadow-sm"
                    style={{ borderColor: `${BLUE}40`, color: BLUE_DARK }}
                  >
                    {c}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* ---------- RIGHT ---------- */}
          <div className="lg:col-span-6 relative">
            {/* big rotating dashed ring behind */}
            <motion.span
              className="absolute -top-8 -right-8 w-72 h-72 sm:w-96 sm:h-96 rounded-full border-2 border-dashed pointer-events-none"
              style={{ borderColor: `${BLUE}40` }}
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="absolute top-10 -left-6 w-24 h-24 rounded-full pointer-events-none"
              style={{ background: `radial-gradient(circle, ${BLUE}55, transparent 70%)` }}
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            {/* IMAGE FRAME */}
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.5, ease }}
              style={{ perspective: 1000 }}
            >
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
                <motion.div
                  onMouseMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    fx.set((e.clientX - r.left) / r.width - 0.5);
                    fy.set((e.clientY - r.top) / r.height - 0.5);
                  }}
                  onMouseLeave={() => {
                    fx.set(0);
                    fy.set(0);
                  }}
                  style={{ rotateX: frameRX, rotateY: frameRY, transformStyle: 'preserve-3d' }}
                  className="relative rounded-[2rem] p-[3px] overflow-hidden"
                >
                  {/* spinning gradient border */}
                  <motion.span
                    className="absolute -inset-[100%]"
                    style={{ background: `conic-gradient(from 0deg, transparent 0 55%, ${BLUE_LIGHT} 78%, ${BLUE} 100%)` }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                  />
                  <div
                    className="relative h-[340px] sm:h-[420px] lg:h-[460px] rounded-[calc(2rem-3px)] overflow-hidden bg-slate-100"
                    style={{ boxShadow: `0 40px 80px -30px ${BLUE}88` }}
                  >
                    <motion.img
                      src="/herosec.jpeg"
                      alt="Dr. Shayan Dental & Orthodontic Care in Karachi"
                      style={{ y: imgY }}
                      className="absolute inset-x-0 -top-6 -bottom-6 w-full h-[calc(100%+3rem)] object-cover object-center"
                      initial={{ scale: 1.25 }}
                      animate={{ scale: [1.05, 1.14] }}
                      transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                    />
                    {/* soft blue tint at bottom so overlapping card feels connected */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-1/3"
                      style={{ background: `linear-gradient(to top, ${BLUE_DEEP}66, transparent)` }}
                    />
                    {/* light sweep */}
                    <motion.span
                      className="absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{ x: ['-200%', '700%'] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
                    />

                    {/* Booking open pill */}
                    <motion.div
                      initial={{ opacity: 0, y: -16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2, duration: 0.6 }}
                      className="absolute top-4 left-4 flex items-center gap-2 bg-white rounded-full pl-2.5 pr-3.5 py-1.5 shadow-lg text-[11px] font-extrabold uppercase"
                      style={{ color: BLUE_DARK }}
                    >
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                      </span>
                      Booking Open
                    </motion.div>

      {/* Hours chip (left side, doctor ka chehra clear rakhne ke liye) */}
<motion.div
  initial={{ opacity: 0, x: -30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: 1.4, duration: 0.7, ease }}
  className="absolute top-16 left-4 hidden sm:block"
>
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="flex items-center gap-2.5 pl-2 pr-3.5 py-2 rounded-2xl text-white shadow-xl"
                        style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})` }}
                      >
                        <motion.span
                          className="grid place-items-center w-8 h-8 rounded-full bg-white"
                          style={{ color: BLUE }}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                        >
                          <TbClock className="w-5 h-5" />
                        </motion.span>
                        <span className="leading-tight">
                          <span className="block text-[11px] font-black uppercase">Sat - Thu · 10 AM - 10 PM</span>
                          <span className="block text-[10px] font-bold text-sky-100">Friday Closed</span>
                        </span>
                      </motion.div>
                    </motion.div>

                    {/* Stat: locations */}
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.6, duration: 0.7, ease }}
                      className="absolute left-4 bottom-24 sm:bottom-28"
                    >
                      <motion.div
                        animate={{ y: [0, 7, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                        className="bg-white rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-3"
                      >
                        <span
                          className="grid place-items-center w-9 h-9 rounded-xl text-white"
                          style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})` }}
                        >
                          <TbMapPin className="w-5 h-5" />
                        </span>
                        <span className="leading-tight">
                          <span className="block text-2xl font-black" style={{ color: BLUE_DEEP }}>
                            <CountUp to={5} />
                          </span>
                          <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                            Locations
                          </span>
                        </span>
                      </motion.div>
                    </motion.div>

                    {/* Stat: treatments */}
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.8, duration: 0.7, ease }}
                      className="absolute right-4 bottom-24 sm:bottom-28"
                    >
                      <motion.div
                        animate={{ y: [0, -7, 0] }}
                        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                        className="bg-white rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center gap-3"
                      >
                        <span
                          className="grid place-items-center w-9 h-9 rounded-xl text-white"
                          style={{ background: `linear-gradient(135deg, ${BLUE_LIGHT}, ${BLUE})` }}
                        >
                          <TbSparkles className="w-5 h-5" />
                        </span>
                        <span className="leading-tight">
                          <span className="block text-2xl font-black" style={{ color: BLUE_DEEP }}>
                            <CountUp to={10} suffix="+" />
                          </span>
                          <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                            Treatments
                          </span>
                        </span>
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* DOCTOR / WHY-US CARD (overlaps image bottom) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.0, ease }}
              className="relative z-20 mx-3 sm:mx-8 -mt-16 sm:-mt-20"
            >
              <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
                <GlassCard className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-black uppercase tracking-tight leading-tight" style={{ color: BLUE_DEEP }}>
                        Dr. Shayan
                      </p>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider mt-0.5" style={{ color: BLUE }}>
                        Dental Surgeon & Orthodontic Specialist
                      </p>
                    </div>
                    <span
                      className="grid place-items-center w-10 h-10 rounded-xl shrink-0"
                      style={{ background: BLUE_SOFT, color: BLUE }}
                    >
                      <TbStethoscope className="w-5 h-5" />
                    </span>
                  </div>

                  <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mt-4 mb-2.5">
                    Why choose us
                  </p>
                  <motion.ul
                    initial="hidden"
                    animate="show"
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 1.4 } } }}
                    className="grid sm:grid-cols-2 gap-x-4 gap-y-2.5"
                  >
                    {whyUs.map((item) => (
                      <motion.li
                        key={item}
                        variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                        className="flex items-center gap-2.5 text-[13px] font-bold text-slate-800"
                      >
                        <span
                          className="grid place-items-center w-6 h-6 rounded-full shrink-0 text-white"
                          style={{ background: BLUE }}
                        >
                          <TbCheck className="w-3.5 h-3.5" />
                        </span>
                        {item}
                      </motion.li>
                    ))}
                  </motion.ul>

                  <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white text-xs font-black uppercase tracking-wider"
                    style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})` }}
                  >
                    <TbBrandWhatsapp className="w-5 h-5" />
                    Chat on WhatsApp
                  </motion.a>
                </GlassCard>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ===== SCROLL HINT ===== */}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 hidden xl:flex flex-col items-center gap-1"
        style={{ color: BLUE }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <TbChevronDown className="w-5 h-5" />
        </motion.span>
      </motion.div>

      {/* ===== SERVICES TICKER ===== */}
      <div
        className="absolute bottom-0 inset-x-0 z-10 overflow-hidden"
        style={{ background: `linear-gradient(90deg, ${BLUE_DEEP}, ${BLUE_DARK}, ${BLUE})` }}
      >
        <motion.div
          className="flex w-max gap-10 py-4 pr-10"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        >
          {[...services, ...services].map((s, i) => (
            <span
              key={i}
              className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-white whitespace-nowrap"
            >
              <TbSparkles className="w-4 h-4 text-sky-200" />
              {s}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}