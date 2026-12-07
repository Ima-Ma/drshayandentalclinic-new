import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  animate,
  useInView,
} from "framer-motion";
import {
  TbAward,
  TbHeartHandshake,
  TbDental,
  TbMapPin,
  TbStarFilled,
  TbQuote,
  TbChevronLeft,
  TbChevronRight,
  TbSparkles,
} from "react-icons/tb";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const SHEET_ID = "14xPlhB72101ZAlaSMGEjgkBhBMxLmeSJbafnBivanbk";
const JSON_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;

const BLUE = "#0477c7";
const BLUE_DARK = "#035a98";
const BLUE_SOFT = "#e8f3fb";

/* ---------- Count-up number ---------- */
const CountUp = ({ to, decimals = 0, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
};

/* ---------- Animation variants ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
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

const Trust = () => {
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState("5.0");
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSheetJSON = async () => {
      try {
        const response = await fetch(JSON_URL);
        const text = await response.text();

        const jsonString = text.substring(47, text.length - 2);
        const parsed = JSON.parse(jsonString);

        let totalStars = 0;
        let validRatingsCount = 0;

        const allParsed = (parsed.table.rows || [])
          .map((row) => {
            const clinicName = row.c?.[1]?.v || "Karachi Clinic";
            const rawRating = String(row.c?.[2]?.v || "5");
            const feedback = String(row.c?.[3]?.v || "").trim();

            const ratingNum = parseInt(rawRating.match(/\d+/)?.[0] || "5", 10);
            const cleanRating = Math.min(Math.max(ratingNum, 1), 5);

            if (feedback) {
              totalStars += cleanRating;
              validRatingsCount++;
            }

            return { clinicName, rating: cleanRating, feedback };
          })
          .filter((r) => r.feedback.length > 0);

        if (validRatingsCount > 0) {
          setAvgRating((totalStars / validRatingsCount).toFixed(1));
          setTotalCount(validRatingsCount);
        }

        setReviews(allParsed);
      } catch (error) {
        console.error("Error fetching patient reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSheetJSON();
  }, []);

  const statistics = [
    {
      value: "5+",
      count: 5,
      suffix: "+",
      label: "Years",
      subtext: "Orthodontic Experience",
      icon: TbAward,
    },
    {
      value: "Braces",
      label: "& Aligners",
      subtext: "Treatment Options",
      icon: TbDental,
    },
    {
      value: "Patient",
      label: "Focused",
      subtext: "Personalised Care",
      icon: TbHeartHandshake,
    },
    {
      value: "Karachi",
      label: "Clinic",
      subtext: "Local Orthodontic Care",
      icon: TbMapPin,
    },
  ];

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Dr. Shayan Orthodontist",
    description:
      "Orthodontic and dental care in Karachi, including braces and clear aligner treatments.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avgRating,
      reviewCount: totalCount || 1,
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <section
      id="trust"
      aria-labelledby="trust-heading"
      className="relative bg-white py-16 sm:py-24 overflow-hidden"
    >
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />

      {/* ---------- Animated background ---------- */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-32 -left-32 w-[26rem] h-[26rem] rounded-full blur-3xl"
          style={{ background: BLUE, opacity: 0.1 }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl"
          style={{ background: BLUE, opacity: 0.1 }}
          animate={{ x: [0, -70, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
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
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border"
            style={{
              borderColor: `${BLUE}30`,
              width: 100 + i * 70,
              height: 100 + i * 70,
              top: `${12 + i * 55}%`,
              right: `${6 + i * 60}%`,
            }}
            animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
            transition={{
              duration: 10 + i * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ---------- Header ---------- */}
        <motion.header
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3"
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
              className="relative"
              animate={{ rotate: [0, 20, -20, 0], scale: [1, 1.25, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <TbSparkles className="w-3.5 h-3.5" style={{ color: BLUE }} />
            </motion.span>
            <span
              className="relative text-[10px] sm:text-xs font-black uppercase tracking-widest"
              style={{ color: BLUE_DARK }}
            >
              Patient Reviews
            </span>
          </motion.div>

          <motion.h2
            variants={item}
            id="trust-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900"
          >
            Trusted Orthodontic Care in{" "}
            <span
              className="relative inline-block bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${BLUE}, ${BLUE_DARK}, #38a8ee, ${BLUE})`,
                backgroundSize: "250% 100%",
                animation: "trustShine 5s linear infinite",
              }}
            >
              Karachi
              <motion.span
                className="absolute left-0 -bottom-1 h-[3px] rounded-full"
                style={{ background: BLUE }}
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.9, ease: "easeOut" }}
              />
            </span>
          </motion.h2>

          <motion.p
            variants={item}
            className="text-sm sm:text-base text-slate-600 leading-relaxed"
          >
            See what our patients say about their braces, aligners and
            orthodontic treatment.
          </motion.p>
        </motion.header>

        {/* ---------- Reviews ---------- */}
        {!loading && (
          <div className="mb-12 sm:mb-16">
            {/* Rating pill */}
            {totalCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex justify-center mb-8"
              >
                <div
                  className="relative p-[1.5px] rounded-full"
                  style={{
                    background: `linear-gradient(135deg, ${BLUE}, #fff 45%, ${BLUE})`,
                    boxShadow: `0 14px 34px -14px ${BLUE}88`,
                  }}
                >
                  <div className="inline-flex items-center gap-3 bg-white rounded-full px-5 py-2.5">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <motion.span
                          key={i}
                          initial={{ scale: 0, rotate: -90 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.4 + i * 0.12,
                            type: "spring",
                            stiffness: 300,
                            damping: 14,
                          }}
                        >
                          <TbStarFilled className="w-4 h-4" />
                        </motion.span>
                      ))}
                    </div>

                    <span
                      className="font-black text-base"
                      style={{ color: BLUE }}
                    >
                      <CountUp to={parseFloat(avgRating)} decimals={1} />
                      /5
                    </span>

                    <span className="text-slate-400 text-xs font-semibold">
                      • <CountUp to={totalCount} /> reviews
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {reviews.length > 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative group px-0 sm:px-8"
              >
                <Swiper
                  modules={[Autoplay, Pagination, Navigation, A11y]}
                  spaceBetween={12}
                  slidesPerView={2}
                  loop={reviews.length > 4}
                  autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  pagination={{
                    clickable: true,
                    el: ".trust-swiper-pagination",
                  }}
                  navigation={{
                    nextEl: ".trust-btn-next",
                    prevEl: ".trust-btn-prev",
                  }}
                  breakpoints={{
                    320: { slidesPerView: 1.4, spaceBetween: 12 },
                    480: { slidesPerView: 1.6, spaceBetween: 14 },
                    640: { slidesPerView: 2, spaceBetween: 16 },
                    768: { slidesPerView: 3, spaceBetween: 16 },
                    1024: { slidesPerView: 4, spaceBetween: 18 },
                    1280: { slidesPerView: 4, spaceBetween: 20 },
                  }}
                  className="!pb-12 !pt-3"
                >
                  {reviews.map((review, idx) => (
                    <SwiperSlide key={idx} className="h-auto">
                      <motion.article
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: (idx % 4) * 0.1,
                          duration: 0.7,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{ y: -8 }}
                        className="trust-card relative h-full min-h-[200px] bg-white rounded-2xl p-4 sm:p-5 flex flex-col overflow-hidden border"
                        style={{
                          borderColor: `${BLUE}22`,
                          boxShadow: `0 12px 30px -16px ${BLUE}55`,
                        }}
                      >
                        {/* top accent bar */}
                        <div
                          className="absolute top-0 inset-x-0 h-1"
                          style={{
                            background: `linear-gradient(90deg, ${BLUE}, #38a8ee, ${BLUE})`,
                          }}
                        />

                        {/* quote icon */}
                        <TbQuote
                          className="absolute top-4 right-3 w-10 h-10"
                          style={{ color: `${BLUE}18` }}
                        />

                        {/* stars */}
                        <div className="flex items-center gap-0.5 mb-3 mt-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <TbStarFilled
                              key={i}
                              className="w-3.5 h-3.5 text-amber-400"
                            />
                          ))}
                        </div>

                        {/* review */}
                        <blockquote className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium line-clamp-5">
                          “{review.feedback}”
                        </blockquote>

                        {/* footer */}
                        <footer className="mt-auto pt-4 flex items-center gap-2 text-[10px] sm:text-xs text-slate-500 font-semibold">
                          <span
                            className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                            style={{ background: BLUE_SOFT }}
                          >
                            <TbMapPin
                              className="w-3.5 h-3.5"
                              style={{ color: BLUE }}
                            />
                          </span>
                          <span className="truncate">{review.clinicName}</span>
                        </footer>
                      </motion.article>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Desktop arrows */}
                <motion.button
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Previous Reviews"
                  className="trust-btn-prev hidden lg:flex absolute -left-2 top-[44%] -translate-y-1/2 z-20 w-10 h-10 rounded-full text-white shadow-lg items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: BLUE }}
                >
                  <TbChevronLeft className="w-5 h-5" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Next Reviews"
                  className="trust-btn-next hidden lg:flex absolute -right-2 top-[44%] -translate-y-1/2 z-20 w-10 h-10 rounded-full text-white shadow-lg items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: BLUE }}
                >
                  <TbChevronRight className="w-5 h-5" />
                </motion.button>

                {/* Pagination */}
                <div className="trust-swiper-pagination flex justify-center gap-1.5 !bottom-0" />
              </motion.div>
            ) : (
              <p className="text-center text-sm text-slate-400">
                Patient reviews will appear here.
              </p>
            )}
          </div>
        )}

        {/* ---------- Clinic highlights ---------- */}
        <section aria-label="Orthodontic clinic highlights">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl p-[1.5px]"
            style={{
              background: `linear-gradient(135deg, ${BLUE}, #ffffff 40%, ${BLUE}66 70%, ${BLUE})`,
              boxShadow: `0 30px 70px -30px ${BLUE}66`,
            }}
          >
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="bg-white rounded-[22px] p-5 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-y-7 lg:gap-y-0"
            >
              {statistics.map((stat, idx) => {
                const StatIcon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    variants={item}
                    whileHover={{ y: -4 }}
                    className={`flex items-center gap-3 sm:justify-center ${
                      idx !== 0 ? "lg:border-l" : ""
                    }`}
                    style={{ borderColor: `${BLUE}1f` }}
                  >
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{
                        duration: 3 + idx * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 text-white"
                      style={{
                        background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})`,
                        boxShadow: `0 10px 22px -8px ${BLUE}aa`,
                      }}
                    >
                      <motion.span
                        className="absolute inset-0 rounded-xl border-2"
                        style={{ borderColor: BLUE }}
                        animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                      <StatIcon className="w-5 h-5 relative" />
                    </motion.div>

                    <div>
                      <p
                        className="text-lg sm:text-2xl font-black leading-tight"
                        style={{ color: BLUE }}
                      >
                        {stat.count ? (
                          <CountUp to={stat.count} suffix={stat.suffix} />
                        ) : (
                          stat.value
                        )}
                      </p>
                      <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-slate-800">
                        {stat.label}
                      </h3>
                      <p className="text-[9px] sm:text-[10px] text-slate-400 mt-0.5">
                        {stat.subtext}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </section>
      </div>

      <style>{`
        @keyframes trustShine {
          0% { background-position: 0% 50%; }
          100% { background-position: 250% 50%; }
        }
        .trust-swiper-pagination .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          background: #cbd5e1;
          opacity: 1;
          transition: all .3s ease;
        }
        .trust-swiper-pagination .swiper-pagination-bullet-active {
          width: 28px;
          background: ${BLUE};
        }
        .trust-card:hover {
          border-color: ${BLUE}88 !important;
          box-shadow: 0 22px 44px -18px ${BLUE}88 !important;
        }
      `}</style>
    </section>
  );
};

export default Trust;