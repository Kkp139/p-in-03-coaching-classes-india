import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pinnacle Coaching | IIT JEE | NEET | Board Exam Classes | Ahmedabad",
  description: "Pinnacle Coaching Institute — top coaching classes in Ahmedabad for IIT JEE, NEET, GUJCET, Class 10 & 12 boards. Expert faculty, small batches, proven results. 90%+ selections every year. Free demo class available.",
  keywords: "coaching classes Ahmedabad, IIT JEE coaching Ahmedabad, NEET coaching Gujarat, GUJCET coaching, board exam classes, tuition Ahmedabad, science coaching Gujarat",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
