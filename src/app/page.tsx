import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturesSection from '@/components/FeaturesSection';
import UseCasesSection from '@/components/UseCasesSection';
import ProcessSection from '@/components/ProcessSection';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-gradient-dark">
      <Navbar />
      <Hero />
      <FeaturesSection />
      <UseCasesSection />
      <ProcessSection />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </main>
  );
}
