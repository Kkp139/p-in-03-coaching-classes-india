"use client";
import { motion } from "framer-motion";

const reasons = [
  { icon: "👨‍🏫", title: "IIT & AIIMS Alumni Faculty", desc: "Our teachers are IIT Bombay, IIT Delhi and AIIMS graduates who cleared the same exams your child is preparing for." },
  { icon: "👥", title: "Small Batches — Max 25", desc: "No 100-student lecture halls. Every student gets personal attention, doubt resolution and performance tracking." },
  { icon: "📊", title: "Weekly Performance Analysis", desc: "Weekly tests with detailed error analysis. We identify weak areas early and address them before the actual exam." },
  { icon: "📱", title: "Parent WhatsApp Updates", desc: "Parents get weekly progress reports and attendance updates via WhatsApp. Full transparency, zero surprises." },
  { icon: "📚", title: "Study Material Included", desc: "Comprehensive study material developed in-house by our faculty — topic notes, solved examples and practice banks." },
  { icon: "🔄", title: "Free Revision Batches", desc: "Free intensive revision batches 60 days before major exams — all enrolled students attend at no extra charge." },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-slate-50" id="why-us">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Why Pinnacle</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">What Makes Us Different</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">{r.icon}</div>
              <h3 className="font-bold text-[#1e3a5f] mb-2">{r.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
