import Navbar from '@/components/Navbar';
import About from '@/components/About';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Nexvora - AI Solutions & IT Consulting',
  description: 'Learn about Nexvora team, our mission, and our journey in AI and technology solutions.',
};

export default function AboutPage() {
  return (
    <main className="bg-gradient-dark">
      <Navbar />
      <About />
      <Footer />
    </main>
  );
}
