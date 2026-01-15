'use client';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Who We Are
            </h2>
            <p className="text-gray-300 mb-4 text-lg">
              Nexvora is a forward-thinking IT solutions company dedicated to transforming businesses through cutting-edge technology and innovative strategies. Since our inception, we've helped hundreds of organizations harness the power of digital transformation.
            </p>
            <p className="text-gray-300 mb-6 text-lg">
              Our team of expert engineers, architects, and consultants bring decades of combined experience across all major technology platforms. We don't just implement solutions—we partner with you to understand your vision and deliver results that exceed expectations.
            </p>

            {/* Key Points */}
            <div className="space-y-4">
              {[
                'Proven track record with Fortune 500 companies',
                'Cutting-edge AI and ML expertise',
                '24/7 customer support and maintenance',
                'Agile development methodology',
              ].map((point, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-cyan-400 mt-1 mr-4 flex items-center justify-center">
                    <svg className="h-4 w-4 text-dark" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-300">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 lg:h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/30 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 border-2 border-cyan-400 rounded-lg animate-spin" style={{ animationDuration: '20s' }}></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border-2 border-blue-400 rounded-lg animate-spin" style={{ animationDuration: '10s', animationDirection: 'reverse' }}></div>
              </div>
              <div className="relative z-10 text-center">
                <div className="text-6xl font-bold glow-text">∞</div>
                <p className="text-cyan-400 mt-4 font-semibold">Innovation Powered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
