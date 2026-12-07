import React from 'react';
import {
  TbBrandInstagram,
  TbBrandFacebook,
  TbBrandWhatsapp,
  TbPhone,
  TbMail,
  TbMapPin,
  TbArrowUpRight,
  TbShieldCheck
} from 'react-icons/tb';

const Footer = () => {
  // Theme: white + #0477c7
  const BLUE = "#0477c7";
  const BLUE_DARK = "#035a98";

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Dr. Shayan", href: "#about" },
    { name: "Services", href: "#treatments" },
    { name: "Smile Journey", href: "#journey" },
    { name: "Why Trust Us", href: "#trust" },
    { name: "Visit Clinic", href: "#locations" }
  ];

  const treatments = [
    "Metal Braces",
    "Ceramic Braces",
    "Clear Aligners",
    "Retainers & Care",
    "Teeth Whitening"
  ];
  // WhatsApp Configuration
  const whatsappPhone = "923432968466"; // Country code (92) + number without leading 0
  const defaultMessage = encodeURIComponent("Hello Dr. Shayan, I would like to book an appointment for a consultation.");
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${defaultMessage}`;
  const socialLinks = [
    { icon: TbBrandInstagram, href: "https://www.instagram.com/drshayandentalclinic/", label: "Instagram", color: "hover:text-pink-600 hover:border-pink-200 hover:bg-pink-50" },
    { icon: TbBrandFacebook, href: "https://www.facebook.com/shayan.ahmed.581161", label: "Facebook", color: "hover:text-[#0477c7] hover:border-[#0477c7]/30 hover:bg-[#e8f3fb]" },
    { icon: TbBrandWhatsapp, href: "https://wa.me/923432968466", label: "WhatsApp", color: "hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50" }
  ];

  return (
    <footer className="relative bg-white border-t-2 text-slate-700 overflow-hidden" style={{ borderTopColor: BLUE }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 relative z-10">

        {/* Main Footer Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-6 sm:gap-8 pb-8 border-b border-slate-200/80">

          {/* Column 1: Brand & Social Links */}
          <div className="col-span-2 lg:col-span-4 space-y-3">
            <a href="#home" className="inline-block">
              <img
                src="./logo.png"
                alt="Dr. Shayan Dental Clinic Logo"
                className="h-14 sm:h-16 w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </a>

            <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed font-medium max-w-sm">
              Providing modern, gentle, and precise orthodontic transformations. Crafting healthy, confident smiles across Karachi.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className={`p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 transition-all duration-200 hover:scale-105 ${item.color}`}
                  >
                    <IconComp className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-1 lg:col-span-2 space-y-2.5">
            <h4
              className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-900 border-b-2 pb-1 inline-block"
              style={{ borderBottomColor: BLUE }}
            >
              Navigation
            </h4>
            <ul className="space-y-1.5 text-[11px] sm:text-xs font-semibold">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-slate-600 hover:text-[#0477c7] transition-colors flex items-center gap-1"
                  >
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Treatments */}
          <div className="col-span-1 lg:col-span-3 space-y-2.5">
            <h4
              className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-900 border-b-2 pb-1 inline-block"
              style={{ borderBottomColor: BLUE }}
            >
              Treatments
            </h4>
            <ul className="space-y-1.5 text-[11px] sm:text-xs font-semibold">
              {treatments.map((item, idx) => (
                <li key={idx} className="text-slate-600 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: BLUE }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Appointments */}
          <div className="col-span-2 md:col-span-4 lg:col-span-3 space-y-2.5">
            <h4
              className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-slate-900 border-b-2 pb-1 inline-block"
              style={{ borderBottomColor: BLUE }}
            >
              Contact Us
            </h4>

            <div className="space-y-2 text-[11px] sm:text-xs font-semibold text-slate-600">
              <div className="flex items-start gap-2">
                <TbMapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: BLUE }} />
                <span>Karachi, Sindh, Pakistan (5 Locations )</span>
              </div>

              <div className="flex items-center gap-2">
                <TbPhone className="w-4 h-4 shrink-0" style={{ color: BLUE }} />
                <a href="tel:03432968466" className="hover:text-[#0477c7] transition">0343-2968466</a>
              </div>

              <div className="flex items-center gap-2">
                <TbMail className="w-4 h-4 shrink-0" style={{ color: BLUE }} />
                <span>drshayanahmed715@gmail.com</span>
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="pt-1">
              <a
                href={whatsappUrl}
                className="w-full py-2 px-3 rounded-lg text-white text-[11px] sm:text-xs font-extrabold flex items-center justify-center gap-1 shadow-md shadow-sky-700/20 hover:opacity-90 transition"
                style={{ background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})` }}
              >
                <span>BOOK CONSULTATION</span>
                <TbArrowUpRight className="w-3.5 h-3.5 text-white" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Credit Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-[11px] font-semibold text-slate-500 text-center sm:text-left">

          <div className="flex items-center gap-1">
            <TbShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>© {new Date().getFullYear()} Dr. Shayan Ahmed Dental Clinic. All Rights Reserved.</span>
          </div>

          <div className="text-slate-400">
            Developed by <span className="font-bold" style={{ color: BLUE_DARK }}>Corestack Technologies</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;