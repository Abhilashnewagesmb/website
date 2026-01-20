'use client';

export default function FeaturesSection() {
  const features = [
    {
      number: '01',
      title: 'Intelligent Automation',
      description: 'Deploy AI-powered systems that automate complex workflows, reduce manual errors, and accelerate your operations with machine learning at scale.',
      icon: '🤖',
    },
    {
      number: '02',
      title: 'Cloud Excellence',
      description: 'Build on robust, secure cloud infrastructure that scales with your business. AWS, Azure, and beyond—we handle the complexity.',
      icon: '☁️',
    },
    {
      number: '03',
      title: 'Enterprise Security',
      description: 'Protect your most valuable assets with military-grade security solutions, compliance frameworks, and 24/7 threat monitoring.',
      icon: '🔐',
    },
    {
      number: '04',
      title: 'Custom Solutions',
      description: 'Tailored software development designed specifically for your unique business challenges and growth objectives.',
      icon: '⚙️',
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-emerald-400 bg-clip-text text-transparent">Why Choose Nexvora</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We combine cutting-edge technology with deep industry expertise to deliver transformative solutions that drive measurable results.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur transition-all duration-300"
            >
              {/* Number Badge */}
              <div className="text-5xl font-bold text-purple-500/20 mb-4 group-hover:text-purple-500/40 transition-colors">
                {feature.number}
              </div>

              {/* Icon */}
              <div className="text-5xl mb-4">{feature.icon}</div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                {feature.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-0 group-hover:opacity-10 transition duration-300 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
