export default function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Pinnacle Coaching</h3>
            <p className="text-blue-300 text-sm mb-1">IIT JEE · NEET · GUJCET</p>
            <p className="text-blue-400 text-xs mb-4">Reg. No.: GUJ/EDU/2010/4521<br/>Ahmedabad, Gujarat</p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="text-[#25d366] text-sm font-medium hover:underline">📲 +91 98765 43210</a>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Our Courses</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              {["IIT JEE (2-Year)","NEET / Medical (2-Year)","GUJCET + Boards","Class 10 Board Booster","Crash Course"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              {["Results","Faculty","Batch Schedule","Free Demo Class","Scholarships"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-blue-200 text-sm">
              <li>📍 201 Education Hub, S.G. Highway, Ahmedabad — 380054</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ info@pinnaclecoaching.com</li>
              <li>⏰ Mon–Sat: 7am–9pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-900 pt-8">
          <p className="text-blue-300 text-xs leading-relaxed mb-3">
            Pinnacle Coaching Institute, Ahmedabad — Expert IIT JEE coaching, NEET coaching, GUJCET preparation and board exam tuition classes in Ahmedabad and Gujarat. Experienced faculty, small batches, proven results with 500+ IIT and 800+ NEET selections since 2010. Serving students across Ahmedabad, Gandhinagar, Anand and surrounding areas.
          </p>
          <p className="text-blue-400 text-xs">© 2024 Pinnacle Coaching Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
