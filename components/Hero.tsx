"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "IIT Selections" },
  { value: "800+", label: "NEET Qualifiers" },
  { value: "98%", label: "Board Pass Rate" },
  { value: "15+", label: "Years Teaching" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1e3a5f]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f] via-[#162d4a] to-[#0f1f33]" />
      {/* Decorative circles */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" as const }}>
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-orange-300 text-xs font-semibold tracking-wider uppercase">Admissions Open — 2025–26 Batch</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Crack IIT JEE &amp;
              <span className="block text-orange-400">NEET with Confidence</span>
            </h1>
            <p className="text-blue-200 text-lg mb-8 leading-relaxed">
              Ahmedabad&apos;s most trusted coaching institute since 2010. Expert faculty, small batches of 25 students, personalised attention and a track record of 500+ IIT &amp; 800+ NEET selections.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="https://wa.me/919876543210?text=Hi%20Pinnacle%2C%20I%20want%20to%20book%20a%20free%20demo%20class." target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#20bc5a] text-white px-7 py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-green-900/30">
                📲 Book Free Demo Class
              </a>
              <a href="#courses"
                className="flex items-center justify-center gap-2 border border-orange-400 text-orange-300 hover:bg-orange-500 hover:text-white px-7 py-4 rounded-xl font-bold text-base transition-all">
                View Courses
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-blue-300">
              <span className="flex items-center gap-1.5"><span className="text-orange-400">✓</span> Small Batches (Max 25)</span>
              <span className="flex items-center gap-1.5"><span className="text-orange-400">✓</span> IIT Alumni Faculty</span>
              <span className="flex items-center gap-1.5"><span className="text-orange-400">✓</span> Study Material Included</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-6 mb-8">
                {stats.map((s, i) => (
                  <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1, ease: "easeOut" as const }}
                    className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="text-3xl font-bold text-orange-400 mb-1">{s.value}</div>
                    <div className="text-blue-300 text-xs">{s.label}</div>
                  </motion.div>
                ))}
              </div>
              <div className="bg-orange-500/15 border border-orange-500/30 rounded-2xl p-5">
                <p className="text-orange-300 font-semibold text-sm mb-2">🎯 2025 Results Announced!</p>
                <p className="text-blue-200 text-sm">47 students from Pinnacle cracked IIT JEE 2025. 89 qualified NEET with top scores. Class 12 boards — 98.7% pass rate.</p>
                <a href="#results" className="mt-3 w-full block text-center bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-bold text-sm transition-colors">
                  See Full Results
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
