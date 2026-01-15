'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-dark/95 backdrop-blur-md border-b border-blue-500/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold glow-text">NEXVORA</div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="#services" className="hover:text-accent transition-colors">Services</Link>
            <Link href="#about" className="hover:text-accent transition-colors">About</Link>
            <Link href="#portfolio" className="hover:text-accent transition-colors">Portfolio</Link>
            <Link href="#contact" className="hover:text-accent transition-colors">Contact</Link>
          </div>

          {/* CTA Button */}
          <button className="hidden md:block glow-button text-white">Get Started</button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <Link href="#services" className="block py-2 hover:text-accent transition-colors">Services</Link>
            <Link href="#about" className="block py-2 hover:text-accent transition-colors">About</Link>
            <Link href="#portfolio" className="block py-2 hover:text-accent transition-colors">Portfolio</Link>
            <Link href="#contact" className="block py-2 hover:text-accent transition-colors">Contact</Link>
            <button className="glow-button w-full mt-4 text-white">Get Started</button>
          </div>
        )}
      </div>
    </nav>
  );
}
