'use client';

export default function ProcessSection() {
  const steps = [
    {
      number: '1',
      title: 'Discovery & Strategy',
      description: 'We deeply understand your business, challenges, and goals to craft a strategic roadmap tailored to your success.',
    },
    {
      number: '2',
      title: 'Design & Planning',
      description: 'Our architects design scalable solutions using modern frameworks and best practices for optimal performance.',
    },
    {
      number: '3',
      title: 'Development & Testing',
      description: 'Expert engineers build with precision, using continuous testing to ensure quality, security, and reliability at every step.',
    },
    {
      number: '4',
      title: 'Deployment & Support',
      description: 'We launch your solution smoothly and provide 24/7 support to ensure continued success and growth.',
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-900/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">How We</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-emerald-400 bg-clip-text text-transparent">Deliver Excellence</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Our proven methodology ensures every project is delivered on time, on budget, and exceeds expectations.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-purple-500/0 via-purple-500/50 to-purple-500/0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                {/* Step Card */}
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300">
                  {/* Number Circle */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center mb-4 text-white font-bold text-lg">
                    {step.number}
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Arrow for desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-8 text-purple-500/30">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
