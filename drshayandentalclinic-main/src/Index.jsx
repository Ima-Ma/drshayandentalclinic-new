import React from 'react';
import Header from './Header';
import Hero from './Hero';
import {
  TbDental,
  TbSparkles,
  TbShieldCheck,
  TbClock,
  TbCircleCheck,
  TbMapPin,
  TbPhone,
  TbMail,
  TbArrowRight,
  TbAward,
  TbChevronRight,
  TbCpu,
  TbUserCheck,
  TbShield,
  TbFileText,
  TbThumbUp,
  TbBrandWhatsapp,
  TbBrandInstagram,
  TbBrandFacebook,
  TbBrandYoutube,
  TbChevronLeft
} from 'react-icons/tb';
import Services from './Services';
import Journey from './Journey';
import Smile from './Smile';
import Trust from './Trust';
import Location from './Location';
import Footer from './Footer';

export default function Index() {
  const navy = "#0B2347";
  const teal = "#008889";

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased">

      {/* Header Section Component */}
      <Header />

      {/* Hero Section Component */}
      <Hero />

      <Smile />
      {/* 3. Services Section */}

      <Services />
      {/* 4. Smile Journey Section */}

      <Journey />
      {/* 5. Smile Talk Section */}

      {/* 6. Why Patients Trust Us & Stats */}
      <Trust />

      {/* 7. CTA & Location Info */}
      <Location />

      {/* 8. Footer */}
      <Footer />

    </div>
  );
}