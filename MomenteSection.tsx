import Image from 'next/image'
import { mockGalleryImages } from '@/lib/mock-data'

export default function MomenteSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="badge-primary mb-4 inline-block">📸 Galerie</span>
          <h2 className="section-title">Echte Momente</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Echte Menschen, echtes Essen, echte Verbindungen – das ist Gemeinsam Essen.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {mockGalleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                index === 0 || index === 5 ? 'md:row-span-2' : ''
              }`}
              style={{
                height: index === 0 || index === 5 ? undefined : '200px',
                minHeight: index === 0 || index === 5 ? '420px' : '200px',
              }}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-10">
          <p className="text-gray-500 italic text-lg">
            &ldquo;Echte Momente, echte Menschen, echtes Essen&rdquo; 🍽️
          </p>
        </div>
      </div>
    </section>
  )
}
