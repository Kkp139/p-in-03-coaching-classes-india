"use client";
import { motion } from "framer-motion";

const results2025 = [
  { name: "Aryan Patel", exam: "IIT JEE Advanced", rank: "AIR 342", stream: "JEE 2025" },
  { name: "Priya Shah", exam: "NEET UG", rank: "AIR 1,204", stream: "NEET 2025" },
  { name: "Kavan Mehta", exam: "IIT JEE Advanced", rank: "AIR 589", stream: "JEE 2025" },
  { name: "Riya Joshi", exam: "NEET UG", rank: "AIR 2,341", stream: "NEET 2025" },
  { name: "Dhruv Desai", exam: "IIT JEE Main", rank: "99.4 Percentile", stream: "JEE 2025" },
  { name: "Sneha Kapoor", exam: "GUJCET", rank: "298/300", stream: "GUJCET 2025" },
];

const yearStats = [
  { year: "2025", iit: 47, neet: 89, gujcet: 156 },
  { year: "2024", iit: 43, neet: 81, gujcet: 142 },
  { year: "2023", iit: 39, neet: 74, gujcet: 131 },
];

export default function Results() {
  return (
    <section className="py-20 bg-slate-50" id="results">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Our Track Record</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">Results That Speak</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Consistent top results year after year — our students crack IIT JEE, NEET and GUJCET with top ranks.</p>
        </motion.div>

        {/* Year-wise stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {yearStats.map((y, i) => (
            <motion.div key={y.year} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: "easeOut" as const }}
              className="bg-[#1e3a5f] rounded-2xl p-6 text-white text-center">
              <div className="text-orange-400 font-bold text-xl mb-4">Class of {y.year}</div>
              <div className="grid grid-cols-3 gap-4">
                <div><div className="text-2xl font-bold">{y.iit}</div><div className="text-blue-300 text-xs">IIT JEE</div></div>
                <div><div className="text-2xl font-bold">{y.neet}</div><div className="text-blue-300 text-xs">NEET</div></div>
                <div><div className="text-2xl font-bold">{y.gujcet}</div><div className="text-blue-300 text-xs">GUJCET</div></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Top rankers */}
        <h3 className="text-xl font-bold text-[#1e3a5f] mb-6 text-center">2025 Top Rankers</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results2025.map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07, ease: "easeOut" as const }}
              className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-lg shrink-0">
                {r.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <div className="font-bold text-[#1e3a5f]">{r.name}</div>
                <div className="text-slate-600 text-xs">{r.exam}</div>
                <div className="text-orange-500 font-bold text-sm">{r.rank}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
