'use client';

export default function UseCasesSection() {
  const useCases = [
    {
      title: 'Enterprise Transformation',
      description: 'Legacy systems holding you back? We modernize your infrastructure and unlock new possibilities for growth and innovation.',
      icon: '🏢',
    },
    {
      title: 'Rapid Growth',
      description: 'Scaling fast? Our cloud-native solutions and automation tools ensure your systems grow alongside your business seamlessly.',
      icon: '📈',
    },
    {
      title: 'Data-Driven Decisions',
      description: 'Turn raw data into actionable intelligence with advanced analytics, ML models, and real-time dashboards that drive strategy.',
      icon: '📊',
    },
    {
      title: 'Security & Compliance',
      description: 'Operating in regulated industries? We ensure your systems meet the highest security and compliance standards globally.',
      icon: '🛡️',
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-900/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">For Every</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Business Need</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Whether you're a startup disrupting your industry or an enterprise optimizing operations, we have solutions that fit.
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, idx) => (
            <div
              key={idx}
              className="group relative p-6 rounded-xl border border-purple-500/20 hover:border-purple-500/50 bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur transition-all duration-300 hover:scale-105"
            >
              <div className="text-5xl mb-4">{useCase.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-white">{useCase.title}</h3>
              <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                {useCase.description}
              </p>

              {/* Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-emerald-600 rounded-xl blur opacity-0 group-hover:opacity-20 transition duration-300 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
