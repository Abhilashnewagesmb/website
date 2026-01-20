'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center pt-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
      
      {/* Animated orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center space-y-8 mb-20">
          {/* Main Problem Statement */}
          <h1 className={`text-5xl md:text-7xl font-bold leading-tight transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <span className="text-white">Your Business Needs</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-emerald-400 bg-clip-text text-transparent">Intelligent Solutions</span>
          </h1>

          {/* Subheading */}
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            In today's fast-paced digital world, staying ahead requires more than just technology—it demands intelligence, innovation, and strategic foresight. We transform your vision into reality.
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center pt-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <Link href="/contact">
              <button className="glow-button text-white px-8 py-4 text-lg font-semibold">
                Start Your Journey
              </button>
            </Link>
            <button
              onClick={() => scrollToSection('features')}
              className="px-8 py-4 rounded-lg border-2 border-purple-500/50 text-white font-semibold hover:bg-purple-500/10 transition-all"
            >
              Explore Features
            </button>
          </div>

          {/* Trusted Stats */}
          <div className={`grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12 border-t border-purple-500/20 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {[
              { number: '500+', label: 'Successful Projects' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '24/7', label: 'Expert Support' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{stat.number}</p>
                <p className="text-sm text-gray-400 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Image Placeholder */}
        <div className={`relative mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-2xl opacity-30"></div>
          <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-purple-500/30 overflow-hidden h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🚀</div>
              <p className="text-gray-400">Premium Technology Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
