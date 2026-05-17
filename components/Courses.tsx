"use client";
import { motion } from "framer-motion";

const courses = [
  {
    badge: "Most Popular",
    title: "IIT JEE Foundation + Advanced",
    target: "Class 11 & 12 (Science)",
    duration: "2 Years",
    subjects: "Physics · Chemistry · Maths",
    features: ["Daily 4-hour sessions","Weekly tests & analysis","Previous year papers","Doubt-clearing sessions","Personal mentor"],
    fee: "₹75,000/year",
    color: "border-orange-400 bg-orange-50",
  },
  {
    badge: "Top Selection",
    title: "NEET / Medical Entrance",
    target: "Class 11 & 12 (Science)",
    duration: "2 Years",
    subjects: "Physics · Chemistry · Biology",
    features: ["NCERT-focused approach","1,000+ MCQ practice daily","Biology special batches","Mock test series","AIIMS pattern coverage"],
    fee: "₹70,000/year",
    color: "border-blue-400 bg-blue-50",
  },
  {
    badge: "Gujarat Focused",
    title: "GUJCET + Board Exam",
    target: "Class 12 (Science)",
    duration: "1 Year",
    subjects: "PCM / PCB + Board",
    features: ["Gujarat board pattern","GUJCET mock tests","Board exam preparation","90%+ success rate","Affordable fee"],
    fee: "₹35,000/year",
    color: "border-green-400 bg-green-50",
  },
  {
    badge: "Foundation",
    title: "Class 10 Board Booster",
    target: "Class 10",
    duration: "1 Year",
    subjects: "Science · Maths + SSC",
    features: ["CBSE & GSEB boards","Concept clarity focus","Chapter-wise tests","Study material included","Weekend batches available"],
    fee: "₹22,000/year",
    color: "border-purple-400 bg-purple-50",
  },
];

export default function Courses() {
  return (
    <section className="py-20 bg-white" id="courses">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Programs</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">Our Courses</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Comprehensive coaching programs designed for every student — from Class 10 boards to IIT JEE &amp; NEET.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-6">
          {courses.map((c, i) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: "easeOut" as const }}
              className={`rounded-2xl p-7 border-2 ${c.color}`}>
              <span className="inline-block bg-[#1e3a5f] text-white text-xs font-bold px-3 py-1 rounded-full mb-4">{c.badge}</span>
              <h3 className="font-bold text-[#1e3a5f] text-xl mb-1">{c.title}</h3>
              <p className="text-slate-500 text-sm mb-1">{c.target} · {c.duration}</p>
              <p className="text-orange-500 font-semibold text-sm mb-4">{c.subjects}</p>
              <ul className="space-y-1.5 mb-6">
                {c.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-slate-700 text-sm">
                    <span className="text-green-500 font-bold">✓</span>{f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#1e3a5f]">{c.fee}</span>
                <a href="https://wa.me/919876543210?text=Hi%20Pinnacle%2C%20I%20want%20details%20about%20admission." target="_blank" rel="noopener noreferrer"
                  className="bg-[#1e3a5f] hover:bg-[#162d4a] text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors">
                  Enquire Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
