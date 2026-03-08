import Link from 'next/link'
import { ChefHat, Instagram, Twitter, Facebook, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      {/* Newsletter Section */}
      <div className="bg-primary">
        <div className="container-custom py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Keine Events verpassen! 🍽️
              </h3>
              <p className="text-white/80 mt-1">
                Wöchentliche Highlights direkt in dein Postfach.
              </p>
            </div>
            <form className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="deine@email.de"
                className="flex-1 md:w-72 px-4 py-3 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-white focus:bg-white/30 transition-all"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-primary font-semibold rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap"
              >
                Anmelden
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                Gemeinsam<span className="text-primary">Essen</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Von Menschen. Für Menschen. Mit gutem Essen. Verbinde dich mit Gastgebern
              in deiner Stadt und erlebe unvergessliche Dinner-Momente.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="mailto:hallo@gemeinsam-essen.de"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="E-Mail"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Entdecken */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Entdecken</h4>
            <ul className="space-y-3">
              {[
                { label: 'Events in Berlin', href: '/events?city=Berlin' },
                { label: 'Events in München', href: '/events?city=München' },
                { label: 'Events in Hamburg', href: '/events?city=Hamburg' },
                { label: 'Alle Events', href: '/events' },
                { label: 'Neue Events', href: '/events?sort=newest' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Gastgeber */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Gastgeber</h4>
            <ul className="space-y-3">
              {[
                { label: 'Gastgeber werden', href: '/host/create-event' },
                { label: 'So funktioniert\'s', href: '/wie-es-funktioniert' },
                { label: 'Gastgeber-Tipps', href: '/blog/gastgeber-tipps' },
                { label: 'Einnahmen berechnen', href: '/host/calculator' },
                { label: 'Erfolgsgeschichten', href: '/blog/erfolgsgeschichten' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hilfe & Rechtliches */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Hilfe & Info</h4>
            <ul className="space-y-3">
              {[
                { label: 'Hilfe-Center', href: '/hilfe' },
                { label: 'Über uns', href: '/ueber-uns' },
                { label: 'Kontakt', href: '/kontakt' },
                { label: 'Datenschutz', href: '/datenschutz' },
                { label: 'Impressum', href: '/impressum' },
                { label: 'AGB', href: '/agb' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 GemeinsamEssen. Alle Rechte vorbehalten. Made with ❤️ in Deutschland.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-gray-500 text-sm flex items-center gap-2">
              🔒 Sichere Zahlung via Stripe
            </span>
            <span className="text-gray-500 text-sm flex items-center gap-2">
              ✓ Verifizierte Gastgeber
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
