"use client";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Aryan Patel", result: "IIT Bombay (CS) — AIR 342", rating: 5, text: "Pinnacle's faculty made complex physics concepts easy. The small batch size meant every doubt got answered. Couldn't have cracked JEE without them." },
  { name: "Priya Shah", result: "NEET 2025 — AIR 1,204", rating: 5, text: "Dr. Sunita's biology teaching is outstanding. NCERT-focused, regular tests, and the revision batch before NEET was a game-changer." },
  { name: "Mihir Joshi", result: "GUJCET — 298/300", rating: 5, text: "Perfect coaching for Gujarat students. They understand GUJCET pattern deeply. I scored 298 and got into L.D. Engineering, Ahmedabad." },
  { name: "Kavya Mehta (Parent)", result: "Class 12 — 95% Board Score", rating: 5, text: "Weekly WhatsApp updates kept us informed about our daughter's progress. Transparent, professional and results-driven. Worth every rupee." },
  { name: "Rohan Desai", result: "IIT Delhi (Electrical) — JEE 2024", rating: 5, text: "Joined the morning batch in Class 11. Two years of consistent coaching and I got IIT Delhi. The faculty never gave up on students who struggled." },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-3">What Students Say</h2>
          <div className="flex items-center justify-center gap-2">
            <span className="text-amber-400 text-xl">★★★★★</span>
            <span className="text-slate-600 font-medium">4.9/5 · 500+ IIT/NEET selections</span>
          </div>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="flex mb-3">{Array.from({length: t.rating}).map((_, j) => <span key={j} className="text-amber-400">★</span>)}</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4 italic">&quot;{t.text}&quot;</p>
              <div className="border-t border-slate-100 pt-4">
                <div className="font-bold text-[#1e3a5f]">{t.name}</div>
                <div className="text-orange-500 text-xs font-medium">{t.result}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
