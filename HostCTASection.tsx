import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Euro, Star, Users } from 'lucide-react'

export default function HostCTASection() {
  return (
    <section className="py-24 bg-secondary overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-9xl">🍽️</div>
        <div className="absolute bottom-10 right-10 text-9xl">👨‍🍳</div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl">🥘</div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <span className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 text-primary text-sm font-medium mb-6">
              👨‍🍳 Gastgeber werden
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
              Dein Tisch ist gedeckt –{' '}
              <span className="text-primary">wer kommt vorbei?</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Teile deine Leidenschaft fürs Kochen, lerne neue Menschen kennen und verdiene
              dabei Geld. Werde Gastgeber und mache deinen Esstisch zum Mittelpunkt
              unvergesslicher Abende.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                { icon: Euro, value: '€500+', label: 'pro Monat möglich' },
                { icon: Star, value: '4.9★', label: 'Ø Bewertung' },
                { icon: Users, value: '2.000+', label: 'aktive Gastgeber' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 rounded-xl p-4 text-center">
                  <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-gray-400 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/host/create-event"
                className="btn-primary text-lg px-8 py-4"
              >
                Jetzt Gastgeber werden
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/wie-es-funktioniert"
                className="inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-full border-2 border-white/30 hover:bg-white/10 transition-all duration-200 text-lg"
              >
                Mehr erfahren
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
                alt="Gastgeber kocht für Gäste"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
            </div>

            {/* Floating Cards */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl">
                  💰
                </div>
                <div>
                  <p className="font-bold text-secondary text-sm">Letzte Auszahlung</p>
                  <p className="text-green-600 font-semibold">+€247,50</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center text-xl">
                  ⭐
                </div>
                <div>
                  <p className="font-bold text-secondary text-sm">Neue Bewertung</p>
                  <p className="text-gray-500 text-xs">&ldquo;Absolut fantastisch!&rdquo;</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
