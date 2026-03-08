import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-pattern">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/70 via-secondary/50 to-secondary/80" />
      </div>

      {/* Floating Food Emojis */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="absolute top-1/4 left-[10%] text-4xl opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}>🍝</span>
        <span className="absolute top-1/3 right-[8%] text-3xl opacity-20 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4s' }}>🥘</span>
        <span className="absolute bottom-1/3 left-[5%] text-3xl opacity-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '3.5s' }}>🍜</span>
        <span className="absolute top-[15%] right-[20%] text-2xl opacity-20 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4.5s' }}>🥗</span>
        <span className="absolute bottom-[25%] right-[15%] text-3xl opacity-20 animate-bounce" style={{ animationDelay: '0.8s', animationDuration: '3.8s' }}>🍷</span>
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white py-32">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 text-sm font-medium">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          Über 500 Events in ganz Deutschland 🇩🇪
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
          Schmeckt besser
          <br />
          <span className="text-primary">zusammen</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Entdecke einzigartige Dinner-Events bei Gastgebern in deiner Stadt.{' '}
          <span className="text-accent font-semibold">Gutes Essen. Neue Leute. Echte Momente.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Link
            href="/events"
            className="btn-primary text-lg px-8 py-4 shadow-xl shadow-primary/30"
          >
            Jetzt entdecken
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/host/create-event"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border-2 border-white/30 hover:bg-white/20 transition-all duration-200 text-lg"
          >
            👨‍🍳 Gastgeber werden
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { value: '500+', label: 'Events pro Monat' },
            { value: '12.000+', label: 'Glückliche Gäste' },
            { value: '4.9★', label: 'Durchschnittsbewertung' },
            { value: '50+', label: 'Städte in DE' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-white/60 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  )
}
