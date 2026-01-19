'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50">
      {/* Glassmorphic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/5 to-transparent backdrop-blur-lg border-b border-cyan-500/20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-20">
          {/* Animated Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-lime-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition"></div>
              <div className="relative px-3 py-2 bg-slate-900 rounded-lg">
                <span className="font-bold text-lg bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent">⚡ NEXVORA</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation with floating cards */}
          <div className="hidden md:flex gap-2">
            {[
              { name: 'Services', href: '/services' },
              { name: 'About', href: '/about' },
              { name: 'Portfolio', href: '/portfolio' },
              { name: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative px-4 py-2 text-sm font-medium group"
              >
                <div className="absolute inset-0 bg-cyan-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all border border-cyan-500/0 group-hover:border-cyan-500/50"></div>
                <span className="relative flex items-center gap-2">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Animated CTA Button */}
          <div className="hidden md:flex">
            <Link href="/contact">
              <button className="relative group px-6 py-2 font-bold rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-lime-500 opacity-75 group-hover:opacity-100 transition"></div>
                <span className="relative flex items-center gap-2 text-slate-900">
                  ✨ Get Started
                </span>
              </button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
          >
            <div className="absolute inset-0 bg-cyan-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all border border-cyan-500/30"></div>
            <span className="relative block w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-lime-400 transition-all"></span>
            <span className="relative block w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-lime-400 transition-all"></span>
            <span className="relative block w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-lime-400 transition-all"></span>
          </button>
        </div>

        {/* Mobile Navigation with glassmorphism */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {[
              { name: 'Services', href: '/services' },
              { name: 'About', href: '/about' },
              { name: 'Portfolio', href: '/portfolio' },
              { name: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-4 py-3 rounded-lg hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
              >
                {item.name}
              </Link>
            ))}
            <Link href="/contact" className="block">
              <button className="w-full mt-2 px-4 py-3 bg-gradient-to-r from-cyan-500 to-lime-500 rounded-lg font-bold text-slate-900 hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
                ✨ Get Started
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
