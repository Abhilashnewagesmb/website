'use client';

import Image from 'next/image';

interface ProjectProps {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

function ProjectCard({ title, category, description, image, tags }: ProjectProps) {
  return (
    <div className="card-gradient group overflow-hidden hover:border-cyan-400/70 transition-all duration-300">
      {/* Image */}
      <div className="w-full h-48 bg-gradient-to-br from-cyan-600/20 to-lime-600/20 rounded-lg mb-4 overflow-hidden group-hover:from-cyan-600/40 group-hover:to-lime-600/40 transition-all">
        <Image 
          src={image}
          alt={title}
          width={400}
          height={200}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="text-sm bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent font-semibold mb-2">{category}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 mb-4 text-sm">{description}</p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag, idx) => (
          <span key={idx} className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-xs text-purple-300">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const projects = [
    {
      title: 'AI-Powered Analytics Platform',
      category: 'AI & Analytics',
      description: 'Real-time data analytics platform with ML-based insights for enterprise clients.',
      image: '/images/ai-analytics.svg',
      tags: ['Python', 'ML', 'Cloud', 'Real-time'],
    },
    {
      title: 'E-commerce Transformation',
      category: 'Web Development',
      description: 'Complete digital transformation of legacy retail system to modern cloud platform.',
      image: '/images/ecommerce.svg',
      tags: ['React', 'Node.js', 'AWS', 'MongoDB'],
    },
    {
      title: 'IoT Monitoring System',
      category: 'IoT & Hardware',
      description: 'Connected device management and real-time monitoring for manufacturing.',
      image: '/images/network.svg',
      tags: ['IoT', 'Edge Computing', 'TypeScript', 'Kubernetes'],
    },
    {
      title: 'Cybersecurity Suite',
      category: 'Security',
      description: 'Enterprise security platform with threat detection and automated response.',
      image: '/images/ai-analytics.svg',
      tags: ['Security', 'Python', 'Machine Learning', 'API'],
    },
    {
      title: 'Mobile Banking App',
      category: 'Mobile Development',
      description: 'Secure mobile banking application with biometric authentication.',
      image: '/images/ecommerce.svg',
      tags: ['React Native', 'iOS', 'Android', 'Blockchain'],
    },
    {
      title: 'Cloud Migration Service',
      category: 'Cloud & DevOps',
      description: 'Zero-downtime migration of monolithic application to microservices.',
      image: '/images/network.svg',
      tags: ['Kubernetes', 'Docker', 'CI/CD', 'Infrastructure'],
    },
  ];

  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title glow-text">Our Portfolio</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} {...project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="glow-button">View All Projects</button>
        </div>
      </div>
    </section>
  );
}
