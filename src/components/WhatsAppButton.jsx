import { COMPANY } from '../data/constants'
import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsAppButton() {
  const phone = COMPANY.whatsappNumber.replace(/\D/g, '')
  const message = encodeURIComponent(
    'Hola KRYOTECH, quisiera solicitar una cotización.'
  )
  const url = `https://wa.me/${phone}?text=${message}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 text-white rounded-full shadow-lg
                 flex items-center justify-center hover:bg-green-600 hover:scale-110 hover:shadow-xl
                 transition-all duration-300 ease-out"
      aria-label="Chatea por WhatsApp"
    >
      <FaWhatsapp className="w-7 h-7" />
    </a>
  )
}
