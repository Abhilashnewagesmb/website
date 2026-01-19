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
    <div className="card-gradient group hover:border-cyan-400/70 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
      <div className="mb-4 text-4xl">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-gray-300 mb-4">{description}</p>
      <ul className="space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-center text-sm text-gray-400">
            <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-lime-400 rounded-full mr-3"></span>
            {feature}
          </li>
        ))}
      </ul>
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
      icon: '📊',
      title: 'Data Analytics',
      description: 'Transform raw data into actionable business intelligence.',
      features: ['BI Dashboards', 'Data Warehousing', 'Real-time Analytics', 'Big Data'],
    },
    {
      icon: '💡',
      title: 'IT Consulting',
      description: 'Strategic guidance to align technology with your business goals.',
      features: ['Digital Strategy', 'Tech Stack Selection', 'Architecture Design', 'Best Practices'],
    },
  ];

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title glow-text">Our Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <ServiceCard key={idx} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
