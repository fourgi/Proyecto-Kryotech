import { ABOUT } from '../data/constants'

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title">{ABOUT.title}</h2>
          <p className="section-subtitle">{ABOUT.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div data-aos="fade-right">
            <div className="space-y-5 text-gray-600 leading-relaxed">
              {ABOUT.paragraphs.map((p, i) => (
                <p key={i} className="text-lg">{p}</p>
              ))}
            </div>

            {/* Stats indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12">
              {ABOUT.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 rounded-2xl bg-gradient-to-b from-primary-50 to-white border border-primary-100"
                >
                  <p className="text-3xl md:text-4xl font-extrabold text-primary-600">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500 mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative" data-aos="fade-left" data-aos-delay="200">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-primary-100 to-teal-50">
              <img
                src="/images/about-kryotech.svg"
                alt="KRYOTECH Instalaciones"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Decorative badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-5 hidden md:block border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-primary-900">Calidad Garantizada</p>
                  <p className="text-sm text-gray-500">Certificaciones ISO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
