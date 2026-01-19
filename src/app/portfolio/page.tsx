import Navbar from '@/components/Navbar';
import Portfolio from '@/components/Portfolio';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Portfolio - Nexvora Projects',
  description: 'View our successful projects and case studies in AI, web development, cloud solutions, and more.',
};

export default function PortfolioPage() {
  return (
    <main className="bg-gradient-dark">
      <Navbar />
      <div className="pt-20">
        <Portfolio />
      </div>
      <Footer />
    </main>
  );
}
