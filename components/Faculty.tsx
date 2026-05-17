"use client";
import { motion } from "framer-motion";

const faculty = [
  { name: "Prof. Ankit Sharma", subject: "Physics", qual: "IIT Bombay (B.Tech + M.Tech)", exp: "12 years", spec: "Mechanics, Electrodynamics, Optics", rating: "4.9/5" },
  { name: "Prof. Neha Patel", subject: "Chemistry", qual: "IIT Delhi (B.Tech), NET Qualified", exp: "10 years", spec: "Organic, Physical & Inorganic Chem", rating: "4.8/5" },
  { name: "Prof. Rahul Mehta", subject: "Mathematics", qual: "IIT Madras (B.Tech)", exp: "14 years", spec: "Calculus, Algebra, Coordinate Geometry", rating: "4.9/5" },
  { name: "Dr. Sunita Joshi", subject: "Biology", qual: "AIIMS Delhi (MBBS)", exp: "8 years", spec: "Botany, Zoology, Human Physiology", rating: "4.8/5" },
];

const subjectColors: Record<string, string> = {
  Physics: "bg-blue-100 text-blue-700",
  Chemistry: "bg-green-100 text-green-700",
  Mathematics: "bg-orange-100 text-orange-700",
  Biology: "bg-purple-100 text-purple-700",
};

export default function Faculty() {
  return (
    <section className="py-20 bg-[#1e3a5f]" id="faculty">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">Expert Teachers</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">Our Faculty</h2>
          <p className="text-blue-300 max-w-xl mx-auto">IIT and AIIMS alumni who&apos;ve personally cleared the exams your child is preparing for.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {faculty.map((f, i) => (
            <motion.div key={f.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.12, ease: "easeOut" as const }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                {f.name.split(" ").slice(1).map(n => n[0]).join("").slice(0,2)}
              </div>
              <h3 className="font-bold text-white mb-1">{f.name}</h3>
              <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full mb-2 ${subjectColors[f.subject]}`}>{f.subject}</span>
              <p className="text-blue-300 text-xs mb-1">{f.qual}</p>
              <p className="text-slate-400 text-xs mb-3">{f.exp} experience</p>
              <p className="text-slate-300 text-xs mb-2">{f.spec}</p>
              <div className="text-amber-400 text-xs font-bold">⭐ {f.rating}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
