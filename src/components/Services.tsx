'use client';

import { ReactNode } from 'react';

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
}

function ServiceCard({ icon, title, description, features }: ServiceCardProps) {
  return (
    <div className="group relative">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>

      {/* Card */}
      <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-purple-500/20 group-hover:border-purple-500/50 transition-all duration-300">
        <div className="mb-4 text-4xl">{icon}</div>
        <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">{title}</h3>
        <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors">{description}</p>
        <ul className="space-y-2">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
              <span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3"></span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Services() {
  const services = [
    {
      icon: '🤖',
      title: 'AI & Machine Learning',
      description: 'Harness the power of artificial intelligence to automate and optimize your operations.',
      features: ['Custom AI Models', 'NLP Solutions', 'Predictive Analytics', 'Computer Vision'],
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable, secure cloud infrastructure tailored to your business needs.',
      features: ['AWS & Azure', 'Cloud Migration', 'DevOps', 'Infrastructure as Code'],
    },
    {
      icon: '🔐',
      title: 'Cybersecurity',
      description: 'Protect your assets with enterprise-grade security solutions.',
      features: ['Threat Detection', 'Security Audit', 'Compliance', 'Incident Response'],
    },
    {
      icon: '⚙️',
      title: 'Custom Development',
      description: 'Bespoke software solutions built to your exact specifications.',
      features: ['Web Applications', 'Mobile Apps', 'Backend Systems', 'API Development'],
    },
    {
      icon: '�',
      title: 'IT Consulting',
      description: 'Strategic guidance to align technology with your business goals and maximize ROI.',
      features: ['Digital Strategy', 'Tech Stack Selection', 'Architecture Design', 'Best Practices'],
    },
  ];

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Our Premium Services</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive solutions designed to transform your business and drive growth</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
