const features = [
  {
    emoji: '😄',
    title: 'Gut gelaunt garantiert',
    description:
      'Jeder Abend ist ein Erlebnis. Unsere Gastgeber sorgen für Atmosphäre, Wärme und unvergessliche Momente.',
  },
  {
    emoji: '🏠',
    title: 'Keine langweiligen Restaurants',
    description:
      'Echte Küchen, echte Menschen, echte Rezepte. Erlebe Gerichte, die du in keinem Restaurant findest.',
  },
  {
    emoji: '🔒',
    title: 'Sichere Zahlung via Stripe',
    description:
      'Deine Zahlung ist vollständig geschützt. Wir nutzen Stripe – den weltweit führenden Zahlungsanbieter.',
  },
  {
    emoji: '✓',
    title: 'Verifizierte Gastgeber',
    description:
      'Alle Gastgeber werden von uns geprüft und verifiziert. Du kannst dich auf Qualität und Sicherheit verlassen.',
  },
  {
    emoji: '🌍',
    title: 'Kulinarische Weltreise',
    description:
      'Von Brasilianisch bis Äthiopisch – entdecke Küchen aus aller Welt, direkt in deiner Stadt.',
  },
  {
    emoji: '👥',
    title: 'Neue Freundschaften',
    description:
      'Gemeinsames Essen verbindet. Viele unserer Gäste haben bei uns Freunde fürs Leben gefunden.',
  },
]

export default function WarumSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="badge-primary mb-4 inline-block">💡 Warum wir?</span>
          <h2 className="section-title">Warum Gemeinsam Essen?</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Weil Essen mehr ist als Nahrung – es ist Verbindung, Kultur und Freude.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-primary/20 hover:bg-primary/5 transition-all duration-300 cursor-default"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                {feature.emoji}
              </div>
              <h3 className="font-display text-lg font-bold text-secondary mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
