"use client";
import { motion } from "framer-motion";

const batches = [
  { name: "Morning Batch", time: "7:00 AM – 10:00 AM", days: "Mon – Sat", course: "IIT JEE / NEET", seats: "8 seats left", urgent: true },
  { name: "Afternoon Batch", time: "2:00 PM – 5:00 PM", days: "Mon – Sat", course: "IIT JEE / NEET", seats: "12 seats left", urgent: false },
  { name: "Evening Batch", time: "5:30 PM – 8:30 PM", days: "Mon – Sat", course: "IIT JEE / NEET / GUJCET", seats: "15 seats left", urgent: false },
  { name: "Weekend Batch", time: "8:00 AM – 2:00 PM", days: "Sat & Sun", course: "All Courses", seats: "5 seats left", urgent: true },
  { name: "Class 10 Evening", time: "6:00 PM – 8:00 PM", days: "Mon – Fri", course: "Class 10 Board", seats: "10 seats left", urgent: false },
  { name: "Crash Course", time: "8:00 AM – 12:00 PM", days: "Daily", course: "JEE/NEET Revision", seats: "Starting June", urgent: false },
];

export default function BatchSchedule() {
  return (
    <section className="py-20 bg-white" id="batches">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Schedule</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">Batch Timings</h2>
          <p className="text-slate-600">Choose a batch that fits your schedule. Seats are limited — book early.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {batches.map((b, i) => (
            <motion.div key={b.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, ease: "easeOut" as const }}
              className={`rounded-2xl p-6 border-2 ${b.urgent ? "border-orange-400 bg-orange-50" : "border-slate-100 bg-slate-50"}`}>
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-[#1e3a5f]">{b.name}</h3>
                {b.urgent && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-bold">Filling Fast</span>}
              </div>
              <div className="space-y-1.5 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2"><span>🕐</span>{b.time}</div>
                <div className="flex items-center gap-2"><span>📅</span>{b.days}</div>
                <div className="flex items-center gap-2"><span>📚</span>{b.course}</div>
                <div className="flex items-center gap-2"><span className="text-green-500">👥</span><span className="text-green-700 font-medium">{b.seats}</span></div>
              </div>
              <a href="https://wa.me/919876543210?text=Hi%20Pinnacle%2C%20I%20want%20to%20book%20a%20seat%20in%20the%20batch." target="_blank" rel="noopener noreferrer"
                className="w-full block text-center bg-[#1e3a5f] hover:bg-[#162d4a] text-white py-2.5 rounded-xl font-bold text-sm transition-colors">
                Reserve Seat
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
