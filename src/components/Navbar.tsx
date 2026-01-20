'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50">
      {/* Premium glassmorphic background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900/20 backdrop-blur-xl border-b border-purple-500/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-20">
          {/* Premium Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center font-bold text-white">
              N
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">NEXVORA</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-1">
            {[
              { name: 'Services', href: '/services' },
              { name: 'About', href: '/about' },
              { name: 'Portfolio', href: '/portfolio' },
              { name: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-purple-500/10 transition-all duration-300"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/contact">
              <button className="glow-button text-white">Get Started</button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center"
          >
            <span className="block w-6 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all"></span>
            <span className="block w-6 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all"></span>
            <span className="block w-6 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all"></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {[
              { name: 'Services', href: '/services' },
              { name: 'About', href: '/about' },
              { name: 'Portfolio', href: '/portfolio' },
              { name: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link key={item.name} href={item.href} className="block px-4 py-3 rounded-lg hover:bg-purple-500/10 transition-all">
                {item.name}
              </Link>
            ))}
            <Link href="/contact" className="block">
              <button className="w-full glow-button text-white mt-2">Get Started</button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
