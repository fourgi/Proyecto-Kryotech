import { HERO, COMPANY } from '../data/constants'
import { HiArrowRight } from 'react-icons/hi'

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-teal-900"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.8) 1px, transparent 0)`,
        backgroundSize: '50px 50px',
      }} />

      {/* Decorative circles */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10 w-full pt-24 pb-16 md:pt-28 md:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-teal-200 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              {COMPANY.tagline}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
              {HERO.title.split(' ').map((word, i) =>
                word === 'Refrigeración' ? (
                  <span key={i}>
                    <span className="text-gradient bg-gradient-to-r from-teal-300 to-primary-200">
                      {word}
                    </span>{' '}
                  </span>
                ) : (
                  <span key={i}>{word} </span>
                )
              )}
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {HERO.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">
              <button
                onClick={() => scrollTo('#contact')}
                className="btn-primary !bg-teal-500 hover:!bg-teal-600 !text-white !border-0 shadow-lg shadow-teal-500/25"
              >
                {HERO.ctaPrimary}
                <HiArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollTo('#services')}
                className="btn-secondary !border-white/30 !text-white hover:!bg-white/10 hover:!border-white/50"
              >
                {HERO.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="relative hidden lg:flex items-center justify-center" data-aos="fade-left" data-aos-delay="200">
            <div className="relative w-full max-w-lg">
              {/* Main illustration card */}
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-white">
                    <p className="font-semibold text-lg">Sistema de Refrigeración</p>
                    <p className="text-sm text-gray-400">Monitoreo en tiempo real</p>
                  </div>
                </div>

                {/* Temperature gauge */}
                <div className="bg-primary-900/50 rounded-2xl p-5 mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-400 text-sm">Temperatura</span>
                    <span className="text-teal-400 font-bold text-2xl">-18°C</span>
                  </div>
                  <div className="w-full bg-primary-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-teal-500 to-primary-300 h-2 rounded-full" style={{ width: '35%' }} />
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Presión', value: '2.4 bar' },
                    { label: 'Humedad', value: '65%' },
                    { label: 'Eficiencia', value: '98%' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-primary-900/30 rounded-xl p-3 text-center">
                      <p className="text-white font-semibold text-sm">{stat.value}</p>
                      <p className="text-gray-500 text-xs">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-teal-500/20 rounded-full blur-xl animate-float" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary-400/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
