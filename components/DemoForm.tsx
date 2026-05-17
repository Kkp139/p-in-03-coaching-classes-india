"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function DemoForm() {
  const [form, setForm] = useState({ name: "", phone: "", course: "", standard: "" });
  const wa = `Hi%20Pinnacle%20Coaching%2C%0AStudent%20Name%3A%20${encodeURIComponent(form.name)}%0ACourse%3A%20${encodeURIComponent(form.course)}%0AClass%3A%20${encodeURIComponent(form.standard)}%0APhone%3A%20${encodeURIComponent(form.phone)}`;

  return (
    <section className="py-20 bg-white" id="contact">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-10">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Free Demo</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mt-2 mb-4">Book Your Free Demo Class</h2>
          <p className="text-slate-600">Attend a live class, meet the faculty and see how we teach — completely free, no commitment.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
          className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Student Name *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white"
                placeholder="Student's full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Parent WhatsApp *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white"
                placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 mb-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Target Course *</label>
              <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white"
                value={form.course} onChange={e => setForm({...form, course: e.target.value})}>
                <option value="">Select course</option>
                <option>IIT JEE (2-Year)</option>
                <option>NEET / Medical (2-Year)</option>
                <option>GUJCET + Boards</option>
                <option>Class 10 Board Booster</option>
                <option>Crash Course (JEE/NEET)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Current Class *</label>
              <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1e3a5f] bg-white"
                value={form.standard} onChange={e => setForm({...form, standard: e.target.value})}>
                <option value="">Select class</option>
                <option>Class 10</option>
                <option>Class 11 (Joining)</option>
                <option>Class 12 (Dropper)</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={`https://wa.me/919876543210?text=${wa}`} target="_blank" rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#20bc5a] text-white py-4 rounded-xl font-bold text-base transition-all shadow-lg shadow-green-200">
              📲 Book via WhatsApp
            </a>
            <button className="flex-1 bg-[#1e3a5f] hover:bg-[#162d4a] text-white py-4 rounded-xl font-bold text-base transition-all">
              📧 Send Enquiry
            </button>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">Demo class within 24 hours · No fees · No obligation</p>
        </motion.div>
      </div>
    </section>
  );
}
