import Navbar from '@/components/Navbar';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Our Services - Nexvora',
  description: 'Explore our AI, Cloud, Cybersecurity, and IT consulting services designed for modern enterprises.',
};

export default function ServicesPage() {
  return (
    <main className="bg-gradient-dark">
      <Navbar />
      <div className="pt-20">
        <Services />
      </div>
      <Footer />
    </main>
  );
}
