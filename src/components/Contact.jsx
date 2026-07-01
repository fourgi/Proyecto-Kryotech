import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { CONTACT, EMAILJS } from '../data/constants'
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { COMPANY } from '../data/constants'

const initialForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'El nombre es obligatorio'
    if (!form.email.trim()) e.email = 'El correo es obligatorio'
    else if (!emailRegex.test(form.email)) e.email = 'Correo inválido'
    if (!form.message.trim()) e.message = 'El mensaje es obligatorio'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', message: '' })

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)

    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          from_company: form.company,
          from_email: form.email,
          from_phone: form.phone,
          message: form.message,
          to_email: COMPANY.email,
        },
        EMAILJS.publicKey,
      )

      setStatus({ type: 'success', message: CONTACT.successMessage })
      setForm(initialForm)
    } catch {
      setStatus({ type: 'error', message: CONTACT.errorMessage })
    } finally {
      setLoading(false)
    }
  }

  const inputClass = (field) =>
    `w-full px-4 py-3.5 rounded-xl border transition-all duration-300 bg-white text-gray-700 placeholder-gray-400
    focus:outline-none focus:ring-2 focus:border-transparent
    ${errors[field]
      ? 'border-red-300 focus:ring-red-400'
      : 'border-gray-200 focus:ring-primary-400'
    }`

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="section-title">{CONTACT.title}</h2>
          <p className="section-subtitle">{CONTACT.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 max-w-5xl mx-auto">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-8" data-aos="fade-right">
            <div className="space-y-6">
              {[
                { icon: HiMail, label: 'Email', value: COMPANY.email },
                { icon: HiPhone, label: 'Teléfono', value: COMPANY.phone },
                { icon: HiLocationMarker, label: 'Dirección', value: COMPANY.address },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-medium">{item.label}</p>
                    <p className="text-gray-700 font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-100">
              <p className="text-gray-500 text-sm leading-relaxed">
                Complete el formulario y nuestro equipo de ingenieros le
                responderá a la brevedad. También puede contactarnos
                directamente por WhatsApp.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3" data-aos="fade-left" data-aos-delay="200">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <input
                    className={inputClass('name')}
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder={CONTACT.fields.name}
                    value={form.name}
                    onChange={onChange}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>
                <div>
                  <input
                    className={inputClass('company')}
                    id="contact-company"
                    type="text"
                    name="company"
                    placeholder={CONTACT.fields.company}
                    value={form.company}
                    onChange={onChange}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <input
                    className={inputClass('email')}
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder={CONTACT.fields.email}
                    value={form.email}
                    onChange={onChange}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <input
                    className={inputClass('phone')}
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder={CONTACT.fields.phone}
                    value={form.phone}
                    onChange={onChange}
                  />
                </div>
              </div>

              <div>
                <textarea
                  className={`${inputClass('message')} min-h-[140px] resize-y`}
                  id="contact-message"
                  name="message"
                  placeholder={CONTACT.fields.message}
                  value={form.message}
                  onChange={onChange}
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full sm:w-auto"
              >
                {loading ? CONTACT.buttonSending : CONTACT.button}
              </button>

              {status.message && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {status.message}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
