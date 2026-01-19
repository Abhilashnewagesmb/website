import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Contact Nexvora - Get in Touch',
  description: 'Contact our team to discuss your project, get a quote, or learn more about our services.',
};

export default function ContactPage() {
  return (
    <main className="bg-gradient-dark">
      <Navbar />
      <div className="pt-20">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
