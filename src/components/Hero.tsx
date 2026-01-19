'use client';

import Link from 'next/link';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 bg-gradient-dark">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-lime-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Animated Badge */}
        <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/40 rounded-full group hover:border-cyan-500/80 transition-all">
          <span className="text-sm bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent font-semibold">🚀 Welcome to the Metaverse of IT</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
          Transform Your Business with
          <br />
          <span className="glow-text">AI-Powered Solutions</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Cutting-edge technology implementation, expert consulting, and intelligent AI solutions designed to elevate your organization to new heights.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/contact" className="group">
            <button className="glow-button group-hover:shadow-2xl transition-all duration-300">
              🚀 Start Your Journey
            </button>
          </Link>
          <button 
            onClick={() => scrollToSection('services')}
            className="px-8 py-3 border-2 border-lime-400 text-lime-400 rounded-lg hover:bg-lime-400/10 hover:border-lime-400/80 transition-all duration-300 font-semibold group relative"
          >
            <div className="absolute inset-0 bg-lime-400/0 group-hover:bg-lime-400/5 rounded-lg transition-colors"></div>
            <span className="relative">📚 Explore Services</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="group cursor-pointer">
            <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">500+</div>
            <div className="text-sm text-gray-400">Projects Delivered</div>
          </div>
          <div className="group cursor-pointer">
            <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform">98%</div>
            <div className="text-sm text-gray-400">Client Satisfaction</div>
          </div>
          <div className="group cursor-pointer">
            <div className="text-3xl font-bold text-cyan-400 group-hover:scale-110 transition-transform">50+</div>
            <div className="text-sm text-gray-400">Expert Team Members</div>
          </div>
        </div>
      </div>
    </section>
  );
}
