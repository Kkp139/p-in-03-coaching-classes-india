import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Courses from "@/components/Courses";
import Results from "@/components/Results";
import WhyUs from "@/components/WhyUs";
import Faculty from "@/components/Faculty";
import BatchSchedule from "@/components/BatchSchedule";
import Testimonials from "@/components/Testimonials";
import DemoForm from "@/components/DemoForm";
import FAQ from "@/components/FAQ";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Results />
        <Courses />
        <WhyUs />
        <Faculty />
        <BatchSchedule />
        <Testimonials />
        <DemoForm />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
