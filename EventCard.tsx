import Image from 'next/image'
import Link from 'next/link'
import { Star, MapPin, Clock, Users, Calendar } from 'lucide-react'
import { EventCard as EventCardType } from '@/types'
import { formatPrice, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface EventCardProps {
  event: EventCardType
  className?: string
}

export default function EventCard({ event, className }: EventCardProps) {
  const spotsLeft = event.vagasDisponiveis
  const isAlmostFull = spotsLeft <= 2
  const isFull = spotsLeft === 0

  return (
    <Link href={`/event/${event.id}`} className={cn('group block', className)}>
      <div className="card hover:-translate-y-1 transition-all duration-300">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={event.imagem}
            alt={event.titulo}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Price Badge */}
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-md">
            <span className="font-display font-bold text-primary text-sm">
              {formatPrice(event.preco)}
            </span>
            <span className="text-gray-500 text-xs"> / Person</span>
          </div>
          {/* Spots Badge */}
          {isAlmostFull && !isFull && (
            <div className="absolute top-3 left-3 bg-accent text-secondary rounded-full px-3 py-1 text-xs font-semibold shadow-md">
              🔥 Nur noch {spotsLeft} Plätze!
            </div>
          )}
          {isFull && (
            <div className="absolute top-3 left-3 bg-gray-800 text-white rounded-full px-3 py-1 text-xs font-semibold shadow-md">
              Ausgebucht
            </div>
          )}
          {/* Cuisine Tag */}
          <div className="absolute bottom-3 left-3">
            <span className="bg-secondary/80 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full font-medium">
              {event.tipo_cozinha}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Host Info */}
          <div className="flex items-center gap-2 mb-3">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-primary/20">
              <Image
                src={event.anfitriao.foto}
                alt={event.anfitriao.nome}
                fill
                className="object-cover"
                sizes="32px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-sm text-gray-600">
                mit <span className="font-semibold text-secondary">{event.anfitriao.nome}</span>
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-3.5 h-3.5 fill-accent text-accent" />
              <span className="text-sm font-semibold text-secondary">
                {event.anfitriao.avaliacao}
              </span>
              <span className="text-xs text-gray-400">({event.anfitriao.totalAvaliacoes})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-display font-semibold text-secondary text-base leading-snug mb-3 line-clamp-2 group-hover:text-primary transition-colors">
            {event.titulo}
          </h3>

          {/* Details */}
          <div className="space-y-1.5 mb-3">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="truncate">{event.localizacao.bairro}, {event.localizacao.cidade}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{formatDate(event.data)}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{event.horario}</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {event.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="badge-primary text-xs">
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1.5 text-sm">
              <Users className="w-4 h-4 text-gray-400" />
              <span className={cn(
                'font-medium',
                isFull ? 'text-gray-400' : isAlmostFull ? 'text-orange-500' : 'text-green-600'
              )}>
                {isFull
                  ? 'Ausgebucht'
                  : `${spotsLeft} von ${event.vagasTotal} Plätzen frei`}
              </span>
            </div>
            <span className={cn(
              'text-sm font-semibold px-3 py-1.5 rounded-full transition-colors',
              isFull
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white'
            )}>
              {isFull ? 'Ausgebucht' : 'Ich hab Hunger!'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
