import { COMPANY, NAV_LINKS } from '../data/constants'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-primary-900 text-white">
      <div className="section-container py-16 md:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/images/logo-kryotech.svg"
                alt={COMPANY.name}
                className="h-9 w-auto brightness-0 invert"
              />
              <span className="font-heading font-bold text-xl">{COMPANY.name}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              {COMPANY.description}
            </p>

            {/* Social placeholder */}
            <div className="flex gap-3 mt-6">
              {['LinkedIn', 'Instagram', 'Facebook'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:bg-teal-500 hover:text-white transition-all duration-300 text-xs font-medium"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-400 mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-400 mb-4">
              Contacto
            </h4>
            <ul className="space-y-3">
              {[
                { icon: HiMail, text: COMPANY.email },
                { icon: HiPhone, text: COMPANY.phone },
                { icon: HiLocationMarker, text: COMPANY.address },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-2.5">
                  <item.icon className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="section-container py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-500">
          <p>{COMPANY.copyright}</p>
          <p>
            Diseñado y desarrollado por{' '}
            <span className="text-gray-400 font-medium">{COMPANY.name}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
