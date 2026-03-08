import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import EventCard from '@/components/events/EventCard'
import { mockEvents } from '@/lib/mock-data'

export default function EventsSection() {
  return (
    <section className="py-24 bg-white" id="events">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="badge-primary mb-4 inline-block">🗓️ Nächste Events</span>
            <h2 className="section-title">Nächste Events</h2>
            <p className="section-subtitle">
              Entdecke authentische Dinner-Erlebnisse in deiner Nähe.
            </p>
          </div>
          <Link
            href="/events"
            className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-200 shrink-0"
          >
            Alle Events ansehen
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['Alle', 'Berlin', 'München', 'Hamburg', 'Köln', 'Frankfurt', 'Vegetarisch', 'Vegan'].map(
            (filter) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === 'Alle'
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {filter}
              </button>
            )
          )}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Link href="/events" className="btn-outline text-base px-8 py-3">
            Mehr Events entdecken
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
