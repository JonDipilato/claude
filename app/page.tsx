import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import TrustBar from '@/components/sections/TrustBar';
import LeadMagnet from '@/components/sections/LeadMagnet';
import Quiz from '@/components/sections/Quiz';
import ROICalculator from '@/components/sections/ROICalculator';
import Services from '@/components/sections/Services';
import Process from '@/components/sections/Process';
import CaseStudies from '@/components/sections/CaseStudies';
import HiddenCost from '@/components/sections/HiddenCost';
import DualCTA from '@/components/sections/DualCTA';
import FAQ from '@/components/sections/FAQ';

export default function Home() {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <LeadMagnet />
        <Quiz />
        <ROICalculator />
        <Services />
        <Process />
        <CaseStudies />
        <HiddenCost />
        <DualCTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
