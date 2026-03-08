import Image from 'next/image'
import { Star, Quote } from 'lucide-react'
import { mockReviews } from '@/lib/mock-data'

export default function ReviewsSection() {
  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="badge-primary mb-4 inline-block">⭐ Bewertungen</span>
          <h2 className="section-title">Was unsere Gäste sagen</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Über 12.000 glückliche Gäste haben bereits unvergessliche Abende erlebt.
          </p>
          {/* Overall Rating */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-6 h-6 fill-accent text-accent" />
            ))}
            <span className="font-display text-2xl font-bold text-secondary ml-2">4.9</span>
            <span className="text-gray-400">(12.847 Bewertungen)</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-primary/10">
                <Quote className="w-10 h-10 fill-current" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= review.avaliacao
                        ? 'fill-accent text-accent'
                        : 'text-gray-200 fill-gray-200'
                    }`}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">
                &ldquo;{review.comentario}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={review.foto}
                    alt={review.autor}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-secondary text-sm">{review.autor}</p>
                  <p className="text-gray-400 text-xs">{review.cidade} · {review.evento}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-14">
          {[
            { icon: '🏆', text: 'Top-bewertete Plattform 2025' },
            { icon: '🔒', text: 'Sichere Zahlung via Stripe' },
            { icon: '✓', text: 'Verifizierte Gastgeber' },
            { icon: '💬', text: '24/7 Kundensupport' },
          ].map((badge) => (
            <div key={badge.text} className="flex items-center gap-2 text-gray-500 text-sm">
              <span className="text-xl">{badge.icon}</span>
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
