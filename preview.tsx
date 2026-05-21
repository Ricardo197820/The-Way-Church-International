import React from "react";
import { motion } from "framer-motion";
import {
  Play,
  MapPin,
  Heart,
  Globe,
  BookOpen,
  Menu,
  ChevronRight,
} from "lucide-react";

export default function TheWayChurchPremiumWebsite() {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-hidden">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#031633]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="The Way Church International"
              className="w-16 h-16 object-contain"
            />

            <div>
              <h1 className="text-2xl font-black text-white leading-none">
                THE WAY
              </h1>
              <p className="text-[#D4A64A] text-sm tracking-[0.2em]">
                CHURCH INTERNATIONAL
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-10 text-white font-semibold">
            <a href="#" className="hover:text-[#D4A64A] transition">
              HOME
            </a>
            <a href="#about" className="hover:text-[#D4A64A] transition">
              ABOUT US
            </a>
            <a href="#ministries" className="hover:text-[#D4A64A] transition">
              MINISTRIES
            </a>
            <a href="#sermons" className="hover:text-[#D4A64A] transition">
              SERMONS
            </a>
            <a href="#events" className="hover:text-[#D4A64A] transition">
              EVENTS
            </a>
            <a href="#contact" className="hover:text-[#D4A64A] transition">
              CONTACT
            </a>
          </nav>

          <button className="hidden lg:flex items-center gap-2 bg-[#D4A64A] hover:bg-[#e7bb63] text-white px-6 py-3 rounded-xl font-bold transition shadow-lg">
            <Play className="w-5 h-5 fill-white" />
            WATCH ONLINE
          </button>

          <button className="lg:hidden text-white">
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center bg-[#031633] overflow-hidden">
        {/* BACKGROUND */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=1600&auto=format&fit=crop"
            alt="Cross"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031633] via-[#031633]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center pt-32">
          {/* LOGO */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <img
              src="/logo.png"
              alt="Church Logo"
              className="w-[500px] max-w-full drop-shadow-2xl"
            />
          </motion.div>

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-6xl md:text-7xl font-black leading-none text-white">
              THE WAY
              <span className="block">CHURCH</span>
              <span className="block text-[#D4A64A] text-5xl mt-3 tracking-[0.15em]">
                INTERNATIONAL
              </span>
            </h2>

            <p className="mt-8 text-2xl text-white/90 leading-relaxed max-w-2xl">
              A Spirit-Filled Church Transforming Lives Through Jesus Christ
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-xl">
              <button className="flex items-center justify-center gap-3 bg-[#D4A64A] hover:bg-[#e8bd67] text-white px-8 py-5 rounded-2xl font-bold text-lg transition shadow-2xl">
                <Play className="w-6 h-6 fill-white" />
                WATCH ONLINE
              </button>

              <button className="flex items-center justify-center gap-3 border border-white/30 hover:bg-white/10 text-white px-8 py-5 rounded-2xl font-bold text-lg transition">
                <MapPin className="w-6 h-6" />
                PLAN YOUR VISIT
              </button>

              <button className="flex items-center justify-center gap-3 border border-white/30 hover:bg-white/10 text-white px-8 py-5 rounded-2xl font-bold text-lg transition">
                <Heart className="w-6 h-6" />
                PRAYER REQUEST
              </button>

              <button className="flex items-center justify-center gap-3 border border-white/30 hover:bg-white/10 text-white px-8 py-5 rounded-2xl font-bold text-lg transition">
                GIVE ONLINE
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-28 bg-gradient-to-b from-white to-slate-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="text-[#D4A64A] font-bold tracking-[0.2em] uppercase">
                Who We Are
              </p>

              <h3 className="text-5xl font-black mt-4 leading-tight text-[#031633]">
                About The Way Church International
              </h3>

              <p className="mt-8 text-xl leading-relaxed text-slate-700">
                We are a Christ-centered, Spirit-filled church committed to
                preaching the Gospel, making disciples, strengthening families,
                serving communities, and reaching nations with the love and
                truth of Jesus Christ.
              </p>

              <button className="mt-10 inline-flex items-center gap-3 bg-[#031633] hover:bg-[#06295a] text-white px-8 py-5 rounded-2xl font-bold transition shadow-xl">
                LEARN MORE ABOUT US
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid gap-8">
              <InfoCard
                icon={<BookOpen className="w-10 h-10" />}
                title="Biblical Teaching"
                text="We teach and uphold the Word of God with truth, relevance, and wisdom."
              />

              <InfoCard
                icon={<Heart className="w-10 h-10" />}
                title="Compassionate Ministry"
                text="We serve our communities with love, hope, and practical support."
              />

              <InfoCard
                icon={<Globe className="w-10 h-10" />}
                title="Global Vision"
                text="We are committed to reaching every nation with the Gospel of Jesus Christ."
              />
            </div>
          </div>
        </div>
      </section>

      {/* MINISTRIES */}
      <section
        id="ministries"
        className="py-28 bg-[#031633] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover"
            alt=""
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center">
            <p className="text-[#D4A64A] uppercase tracking-[0.2em] font-bold">
              Our Ministries
            </p>

            <h3 className="text-5xl font-black mt-4">
              Serving With Purpose
            </h3>

            <p className="mt-6 text-xl text-white/80 max-w-3xl mx-auto">
              We have ministries that care for every age and calling, building
              strong believers and impacting our world for Christ.
            </p>
          </div>

          <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <MinistryCard title="Men’s Ministry" />
            <MinistryCard title="Women’s Ministry" />
            <MinistryCard title="Youth Ministry" />
            <MinistryCard title="Children’s Ministry" />
            <MinistryCard title="Prayer & Intercession" />
            <MinistryCard title="Outreach & Missions" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="bg-black text-white py-16 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <img
            src="/logo.png"
            alt="Church Logo"
            className="w-28 mx-auto mb-8"
          />

          <h4 className="text-3xl font-black">
            THE WAY CHURCH INTERNATIONAL
          </h4>

          <p className="mt-4 text-white/70 text-lg">
            The Way of Christ | The Truth of God | The Life in the Spirit
          </p>

          <div className="mt-10 text-white/60">
            © 2026 The Way Church International. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

/* COMPONENTS */

function InfoCard({ icon, title, text }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl p-10 shadow-2xl border border-slate-100"
    >
      <div className="text-[#031633] mb-6">{icon}</div>

      <h4 className="text-2xl font-black text-[#031633] mb-4">
        {title}
      </h4>

      <p className="text-slate-600 text-lg leading-relaxed">
        {text}
      </p>
    </motion.div>
  );
}

function MinistryCard({ title }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-10 text-center shadow-2xl"
    >
      <h4 className="text-2xl font-bold">{title}</h4>
    </motion.div>
  );
}