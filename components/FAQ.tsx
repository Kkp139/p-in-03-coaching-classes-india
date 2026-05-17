"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "What is the batch size at Pinnacle Coaching?", a: "Maximum 25 students per batch. We strictly cap this to ensure every student gets personal attention, doubt resolution and regular performance monitoring by faculty." },
  { q: "Do you provide study material?", a: "Yes. All enrolled students receive our comprehensive study material — topic-wise notes, solved examples, previous year papers (last 15 years) and daily practice sheets. All included in the course fee." },
  { q: "How is attendance and progress tracked?", a: "Daily attendance is recorded. Parents receive weekly WhatsApp updates on attendance, test scores and areas needing improvement. Monthly parent-teacher meetings are held at the institute." },
  { q: "Are there scholarships available?", a: "Yes. Students scoring 90%+ in Class 10 boards get up to 25% scholarship. Students from economically weaker sections can apply for our merit-cum-means scholarship. Call us to know eligibility." },
  { q: "What if my child misses a class?", a: "Missed classes can be attended in any parallel batch on the same topic. Class recordings are also shared via WhatsApp group so no student ever falls behind due to absence." },
  { q: "Do you offer online coaching?", a: "We primarily focus on offline classes for better engagement. However, for outstation students or in emergencies, we offer hybrid classes with live streaming and recorded sessions." },
  { q: "When do new batches start?", a: "New academic batches start in June (for Class 11 joining) and July (for droppers). Crash course batches for current Class 12 students start in January. Admission is open throughout the year." },
  { q: "What is the fee payment structure?", a: "Fees can be paid in two instalments — 50% at admission and 50% before the second semester. EMI options are available via HDFC and ICICI bank. No hidden fees." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 bg-slate-50" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">Frequently Asked Questions</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05, ease: "easeOut" as const }}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-[#1e3a5f] hover:bg-slate-50 transition-colors text-sm">
                <span>{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-orange-500 text-2xl leading-none ml-4 shrink-0">+</motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" as const }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 text-sm leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
