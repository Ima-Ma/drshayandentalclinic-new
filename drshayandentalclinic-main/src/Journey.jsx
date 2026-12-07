import React, { useState, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  TbSparkles,
  TbClock,
  TbCalendarEvent,
  TbChevronLeft,
  TbChevronRight,
  TbPlayerPause,
  TbPlayerPlay,
  TbArrowRight,
} from "react-icons/tb";

const BLUE = "#0477c7";
const BLUE_DARK = "#035a98";
const BLUE_SOFT = "#e8f3fb";
const AUTOPLAY_SECONDS = 6;

const casesData = [
  {
    id: "01",
    category: "ORTHODONTICS",
    title: "Orthodontic Alignment",
    treatment: "Orthodontic Treatment",
    description:
      "A personalized orthodontic plan focused on improving tooth alignment, spacing and overall bite harmony.",
    duration: "8 Months*",
    image: "./Orthod.jpeg",
  },
  {
    id: "02",
    category: "SCALING",
    title: "Deep Cleaning & Scaling",
    treatment: "Scaling & Polishing",
    description:
      "Professional removal of plaque and tartar to restore a cleaner, fresher and healthier looking smile.",
    duration: "1 Visit*",
    image: "./Scaling.jpeg",
  },
  {
    id: "03",
    category: "SOFT BASE",
    title: "Comfortable Soft Base",
    treatment: "Soft Base Denture",
    description:
      "A comfortable soft-base solution designed around the patient's individual fit and daily comfort needs.",
    duration: "2 Weeks*",
    image: "./SoftBase.jpeg",
  },
  {
    id: "04",
    category: "COMPOSITE",
    title: "Composite Restoration",
    treatment: "Composite Filling / Bonding",
    description:
      "Tooth-colored composite work to restore shape, appearance and natural look of the affected teeth.",
    duration: "1 Visit*",
    image: "./Composite.jpeg",
  },
  {
    id: "05",
    category: "CROWN",
    title: "Dental Crown Restoration",
    treatment: "Dental Crown",
    description:
      "A custom-made crown planned to protect and restore the strength, shape and look of the tooth.",
    duration: "1–2 Weeks*",
    image: "./Crown.jpeg",
  },
];

/* ---------- Slide animation variants ---------- */
const imageVariants = {
  enter: (dir) => ({
    opacity: 0,
    scale: 1.15,
    clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
  }),
  center: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0 0% 0 0%)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    opacity: 0,
    scale: 0.95,
    clipPath: dir > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
  }),
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const Journey = () => {
  const [[active, direction], setActive] = useState([0, 1]);
  const [playing, setPlaying] = useState(true);

  const current = casesData[active];

  const go = useCallback((next, dir) => {
    setActive([(next + casesData.length) % casesData.length, dir]);
  }, []);

  const next = () => go(active + 1, 1);
  const prev = () => go(active - 1, -1);
  const jump = (i) => go(i, i > active ? 1 : -1);

  /* ---------- 3D tilt on image ---------- */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 14 });
  const sy = useSpring(my, { stiffness: 120, damping: 14 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-3, 3]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [3, -3]);

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="journey"
      className="relative py-16 sm:py-24 bg-white overflow-hidden"
    >
      {/* ---------- Animated background ---------- */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full blur-3xl"
          style={{ background: BLUE, opacity: 0.12 }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-32 w-[30rem] h-[30rem] rounded-full blur-3xl"
          style={{ background: BLUE, opacity: 0.1 }}
          animate={{ x: [0, -70, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* dotted grid */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: `radial-gradient(${BLUE}22 1px, transparent 1px)`,
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        {/* floating rings */}
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border"
            style={{
              borderColor: `${BLUE}33`,
              width: 90 + i * 60,
              height: 90 + i * 60,
              top: `${18 + i * 22}%`,
              left: `${8 + i * 34}%`,
            }}
            animate={{ y: [0, -22, 0], rotate: [0, 180, 360] }}
            transition={{
              duration: 9 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ---------- Header ---------- */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3"
        >
          <motion.div
            variants={item}
            className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full overflow-hidden border"
            style={{ background: BLUE_SOFT, borderColor: `${BLUE}40` }}
          >
            <motion.span
              className="absolute inset-y-0 w-10 -skew-x-12 bg-white/70"
              animate={{ left: ["-20%", "120%"] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                repeatDelay: 1.8,
                ease: "easeInOut",
              }}
            />
            <motion.span
              animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.25, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="relative"
            >
              <TbSparkles className="w-3.5 h-3.5" style={{ color: BLUE }} />
            </motion.span>
            <span
              className="relative text-[10px] sm:text-xs font-black uppercase tracking-widest"
              style={{ color: BLUE_DARK }}
            >
              Real Patient Journeys
            </span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900"
          >
            THE{" "}
            <span
              className="relative inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${BLUE}, ${BLUE_DARK}, #38a8ee, ${BLUE})`,
                backgroundSize: "250% 100%",
                animation: "journeyShine 5s linear infinite",
              }}
            >
              SMILE JOURNEY™
              <motion.span
                className="absolute left-0 -bottom-1 h-[3px] rounded-full"
                style={{ background: BLUE }}
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ delay: 0.8, duration: 0.9, ease: "easeOut" }}
                viewport={{ once: true }}
              />
            </span>
          </motion.h2>

          <motion.h3
            variants={item}
            className="text-sm sm:text-lg font-bold tracking-wide"
            style={{ color: BLUE }}
          >
            Real Dental Treatment Results in Karachi
          </motion.h3>

          <motion.p
            variants={item}
            className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto"
          >
            Explore selected before-and-after dental treatment cases by Dr.
            Shayan. Each case represents an individual treatment plan based on
            the patient's dental needs.
          </motion.p>
        </motion.div>

        {/* ---------- Chips nav ---------- */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 sm:justify-center -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {casesData.map((c, i) => {
            const isActive = i === active;
            return (
              <motion.button
                key={c.id}
                onClick={() => jump(i)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-4 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold whitespace-nowrap shrink-0 border"
                style={{
                  borderColor: isActive ? BLUE : "#e2e8f0",
                  color: isActive ? "#fff" : "#475569",
                  background: isActive ? "transparent" : "#fff",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="chipBg"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})`,
                      boxShadow: `0 8px 22px -6px ${BLUE}99`,
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">
                  {c.id} · {c.category}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* ---------- Main card ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl p-[1.5px]"
          style={{
            background: `linear-gradient(135deg, ${BLUE}, #ffffff 40%, ${BLUE}66 70%, ${BLUE})`,
            boxShadow: `0 30px 80px -30px ${BLUE}66`,
          }}
        >
          <div className="relative bg-white/95 backdrop-blur rounded-[22px] p-4 sm:p-8 overflow-hidden">
            {/* giant outlined number */}
            <AnimatePresence mode="wait">
              <motion.span
                key={current.id}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none select-none absolute -right-2 -top-6 sm:-top-10 text-[9rem] sm:text-[15rem] font-black leading-none"
                style={{
                  color: "transparent",
                  WebkitTextStroke: `1.5px ${BLUE}25`,
                }}
              >
                {current.id}
              </motion.span>
            </AnimatePresence>

            <div className="relative grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* ----- Image ----- */}
              <div className="lg:col-span-7">
                {/* Top row: badge + arrows (outside the image so nothing is covered) */}
                <div className="flex items-center justify-between mb-3">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center gap-1.5 text-white text-[9px] sm:text-[10px] font-black px-3 py-1.5 rounded-full tracking-wider uppercase"
                    style={{ background: BLUE }}
                  >
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-white"
                      animate={{ scale: [1, 1.8, 1], opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                    Before → After Result
                  </motion.div>

                  <div className="flex items-center gap-2">
                    <motion.button
                      onClick={prev}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label="Previous Case"
                      className="text-white p-2 rounded-full shadow-md"
                      style={{ background: BLUE }}
                    >
                      <TbChevronLeft className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      onClick={next}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label="Next Case"
                      className="text-white p-2 rounded-full shadow-md"
                      style={{ background: BLUE }}
                    >
                      <TbChevronRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>

                <div style={{ perspective: 1200 }}>
                  <motion.div
                    onMouseMove={handleMove}
                    onMouseLeave={handleLeave}
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    className="relative h-80 sm:h-[32rem] rounded-2xl overflow-hidden bg-white border shadow-2xl"
                  >
                    <AnimatePresence initial={false} custom={direction}>
                      <motion.div
                        key={current.image}
                        custom={direction}
                        variants={imageVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="absolute inset-0"
                      >
                        {/* soft blurred fill so empty space looks premium */}
                        <img
                          src={current.image}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-40"
                        />
                        {/* full image, nothing cropped */}
                        <img
                          src={current.image}
                          alt={`Before and after ${current.treatment} - ${current.title}`}
                          className="relative w-full h-full object-contain p-2"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* subtle light sweep */}
                    <motion.div
                      className="absolute inset-y-0 w-24 pointer-events-none -skew-x-12"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
                      }}
                      animate={{ left: ["-30%", "130%"] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 4,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>
                </div>

                {/* autoplay progress (below the image) */}
                <div
                  className="mt-3 h-1 rounded-full overflow-hidden"
                  style={{ background: `${BLUE}22` }}
                >
                  <motion.div
                    key={`${active}-${playing}`}
                    className="h-full rounded-full"
                    style={{ background: BLUE }}
                    initial={{ width: "0%" }}
                    animate={{ width: playing ? "100%" : "0%" }}
                    transition={{
                      duration: playing ? AUTOPLAY_SECONDS : 0,
                      ease: "linear",
                    }}
                    onAnimationComplete={() => playing && next()}
                  />
                </div>
              </div>

              {/* ----- Details ----- */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    variants={container}
                    initial="hidden"
                    animate="show"
                    exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
                  >
                    <motion.div
                      variants={item}
                      className="flex items-center gap-2 mb-3"
                    >
                      <span
                        className="text-white text-[10px] sm:text-xs font-black px-3 py-1 rounded-md tracking-wider"
                        style={{ background: BLUE }}
                      >
                        CASE {current.id}
                      </span>
                      <span
                        className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md border"
                        style={{
                          color: BLUE_DARK,
                          background: BLUE_SOFT,
                          borderColor: `${BLUE}33`,
                        }}
                      >
                        {current.category}
                      </span>
                    </motion.div>

                    <motion.h4
                      variants={item}
                      className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight mb-3"
                    >
                      {current.title}
                    </motion.h4>

                    <motion.p
                      variants={item}
                      className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5"
                    >
                      {current.description}
                    </motion.p>

                    <motion.div
                      variants={item}
                      className="rounded-2xl p-4 space-y-3 border"
                      style={{ background: BLUE_SOFT, borderColor: `${BLUE}22` }}
                    >
                      <div className="flex justify-between items-center text-xs sm:text-sm">
                        <span className="text-slate-500 font-medium">
                          Applied Treatment
                        </span>
                        <span
                          className="font-bold text-right"
                          style={{ color: BLUE_DARK }}
                        >
                          {current.treatment}
                        </span>
                      </div>
                      <div
                        className="h-px"
                        style={{ background: `${BLUE}22` }}
                      />
                      <div className="flex justify-between items-center text-xs sm:text-sm">
                        <span className="text-slate-500 font-medium flex items-center gap-1">
                          <TbClock className="w-4 h-4" style={{ color: BLUE }} />
                          Duration
                        </span>
                        <span className="font-bold text-slate-900">
                          {current.duration}
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {/* CTA */}
                <div className="flex items-center gap-3">
                  <motion.a
                    href="#book"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative flex-1 overflow-hidden text-white text-xs sm:text-sm font-extrabold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2"
                    style={{
                      background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})`,
                      boxShadow: `0 14px 30px -10px ${BLUE}aa`,
                    }}
                  >
                    <motion.span
                      className="absolute inset-y-0 w-12 -skew-x-12 bg-white/25"
                      animate={{ left: ["-25%", "125%"] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1.5,
                        ease: "easeInOut",
                      }}
                    />
                    <TbCalendarEvent className="w-4 h-4 relative" />
                    <span className="relative">BOOK A CONSULTATION</span>
                    <motion.span
                      className="relative"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.3, repeat: Infinity }}
                    >
                      <TbArrowRight className="w-4 h-4" />
                    </motion.span>
                  </motion.a>

                  <motion.button
                    onClick={() => setPlaying((p) => !p)}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    aria-label={playing ? "Pause autoplay" : "Play autoplay"}
                    className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center border bg-white"
                    style={{ borderColor: `${BLUE}55`, color: BLUE }}
                  >
                    {playing ? (
                      <TbPlayerPause className="w-5 h-5" />
                    ) : (
                      <TbPlayerPlay className="w-5 h-5" />
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ---------- Dots ---------- */}
        <div className="flex justify-center items-center gap-2 mt-8">
          {casesData.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => jump(i)}
              aria-label={`Go to case ${i + 1}`}
              animate={{
                width: active === i ? 32 : 8,
                backgroundColor: active === i ? BLUE : "#cbd5e1",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="h-2 rounded-full"
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes journeyShine {
          0% { background-position: 0% 50%; }
          100% { background-position: 250% 50%; }
        }
      `}</style>
    </section>
  );
};

export default Journey;