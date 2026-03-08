import { Search, CreditCard, Smile } from 'lucide-react'
import Link from 'next/link'

const steps = [
  {
    icon: Search,
    emoji: '🔍',
    step: '01',
    title: 'Entdecke',
    description:
      'Stöbere durch einzigartige Dinner-Events in deiner Stadt. Filtere nach Küche, Datum, Preis und Verfügbarkeit.',
    color: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    icon: CreditCard,
    emoji: '🔒',
    step: '02',
    title: 'Buche',
    description:
      'Reserviere deinen Platz sicher und einfach via Stripe. Deine Zahlung ist bis zur Bestätigung geschützt.',
    color: 'bg-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: Smile,
    emoji: '🎉',
    step: '03',
    title: 'Genieße',
    description:
      'Erscheine, iss fantastisches Essen und mache neue Freunde. Jeder Abend ist ein unvergessliches Erlebnis!',
    color: 'bg-green-50',
    iconColor: 'text-green-500',
  },
]

export default function WieEsFunktioniertSection() {
  return (
    <section className="py-24 bg-[#FAFAFA]" id="wie-es-funktioniert">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="badge-primary mb-4 inline-block">✨ Einfach & Sicher</span>
          <h2 className="section-title">Wie es funktioniert</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            In drei einfachen Schritten zu deinem nächsten unvergesslichen Dinner-Erlebnis.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 z-0" />

          {steps.map((step, index) => (
            <div key={step.step} className="relative text-center group">
              {/* Step Number */}
              <div className="relative inline-flex mb-6">
                <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center text-4xl shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  {step.emoji}
                </div>
                <div className="absolute -top-2 -right-2 w-7 h-7 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                  {index + 1}
                </div>
              </div>

              {/* Content */}
              <h3 className="font-display text-2xl font-bold text-secondary mb-3">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link href="/events" className="btn-primary text-lg px-8 py-4">
            Jetzt loslegen 🚀
          </Link>
          <p className="text-gray-400 text-sm mt-4">
            Kostenlos registrieren · Keine versteckten Gebühren
          </p>
        </div>
      </div>
    </section>
  )
}
