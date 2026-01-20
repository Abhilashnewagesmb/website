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
    <div className="group relative h-full">
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-emerald-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-500"></div>

      {/* Card */}
      <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg overflow-hidden border border-purple-500/20 group-hover:border-purple-500/50 transition-all duration-300 h-full flex flex-col">
        {/* Image */}
        <div className="w-full h-48 bg-gradient-to-br from-purple-600/20 to-pink-600/20 overflow-hidden group-hover:from-purple-600/40 group-hover:to-pink-600/40 transition-all">
          <Image 
            src={image}
            alt={title}
            width={400}
            height={200}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-6 flex flex-col">
          <div className="text-sm bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold mb-2">{category}</div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">{title}</h3>
          <p className="text-gray-400 mb-4 text-sm flex-1">{description}</p>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag, idx) => (
              <span key={idx} className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-xs text-purple-300 hover:border-purple-500/50 transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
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
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Showcase of Excellence</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Explore our most impactful projects and transformations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} {...project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="glow-button text-white px-8 py-4 text-lg font-semibold">View All Projects</button>
        </div>
      </div>
    </section>
  );
}
