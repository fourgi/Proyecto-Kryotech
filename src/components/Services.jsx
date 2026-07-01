import { SERVICES } from '../data/constants'
import {
  FaIndustry,
  FaSnowflake,
  FaTools,
  FaWrench,
  FaWind,
  FaRobot,
  FaHeadset,
  FaProjectDiagram,
} from 'react-icons/fa'

const iconMap = {
  FaIndustry: FaIndustry,
  FaSnowflake: FaSnowflake,
  FaTools: FaTools,
  FaWrench: FaWrench,
  FaWind: FaWind,
  FaRobot: FaRobot,
  FaHeadset: FaHeadset,
  FaProjectDiagram: FaProjectDiagram,
}

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="section-container">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title">Nuestros Servicios</h2>
          <p className="section-subtitle">
            Soluciones integrales en refrigeración industrial, climatización e
            ingeniería para todo tipo de industrias.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || FaIndustry
            return (
              <div
                key={service.title}
                className="card-service"
                data-aos="fade-up"
                data-aos-delay={(i % 4) * 100}
              >
                <div className="card-service-icon">
                  <Icon className="card-service-icon-svg" />
                </div>
                <h3 className="text-lg font-bold text-primary-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="card-service-accent" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
