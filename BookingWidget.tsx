'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Minus, Plus, Shield, Star, Users } from 'lucide-react'
import { EventCard } from '@/types'
import { formatPrice, calculateTotal } from '@/lib/utils'

interface BookingWidgetProps {
  event: EventCard
}

export default function BookingWidget({ event }: BookingWidgetProps) {
  const [guests, setGuests] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const { subtotal, serviceFee, total } = calculateTotal(event.preco, guests)
  const maxGuests = Math.min(event.vagasDisponiveis, 6)
  const isFull = event.vagasDisponiveis === 0

  const handleBook = async () => {
    setIsLoading(true)
    // Redirect to checkout or login
    setTimeout(() => {
      setIsLoading(false)
      window.location.href = `/checkout?event=${event.id}&guests=${guests}`
    }, 1000)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-orange-400 p-5 text-white">
        <div className="flex items-baseline gap-1">
          <span className="font-display text-3xl font-bold">{formatPrice(event.preco)}</span>
          <span className="text-white/80">/ Person</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <Star className="w-4 h-4 fill-white text-white" />
          <span className="font-semibold">{event.anfitriao.avaliacao}</span>
          <span className="text-white/70 text-sm">({event.anfitriao.totalAvaliacoes} Bewertungen)</span>
        </div>
      </div>

      <div className="p-5">
        {/* Availability */}
        <div className="flex items-center gap-2 mb-5 p-3 bg-green-50 rounded-xl">
          <Users className="w-4 h-4 text-green-600" />
          <span className="text-green-700 text-sm font-medium">
            {isFull
              ? 'Leider ausgebucht'
              : `Noch ${event.vagasDisponiveis} von ${event.vagasTotal} Plätzen verfügbar`}
          </span>
        </div>

        {!isFull && (
          <>
            {/* Guest Selector */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-secondary mb-2">
                Anzahl Personen
              </label>
              <div className="flex items-center gap-4 border border-gray-200 rounded-xl p-3">
                <button
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                  disabled={guests <= 1}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="flex-1 text-center">
                  <span className="font-display text-2xl font-bold text-secondary">{guests}</span>
                  <span className="text-gray-400 text-sm ml-1">
                    {guests === 1 ? 'Person' : 'Personen'}
                  </span>
                </div>
                <button
                  onClick={() => setGuests(Math.min(maxGuests, guests + 1))}
                  disabled={guests >= maxGuests}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <p className="text-gray-400 text-xs mt-1 text-center">
                Max. {maxGuests} Personen pro Buchung
              </p>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2 mb-5 p-4 bg-gray-50 rounded-xl">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{formatPrice(event.preco)} × {guests} {guests === 1 ? 'Person' : 'Personen'}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Servicegebühr (10%)</span>
                <span>{formatPrice(serviceFee)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-secondary">
                <span>Gesamt</span>
                <span className="text-primary text-lg">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Book Button */}
            <button
              onClick={handleBook}
              disabled={isLoading}
              className="w-full btn-primary text-lg py-4 justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Leckeres wird vorbereitet...
                </span>
              ) : (
                'Ich hab Hunger! 🍽️'
              )}
            </button>

            <p className="text-center text-gray-400 text-xs mt-3">
              Keine Zahlung jetzt · Kostenlose Stornierung bis 48h vorher
            </p>
          </>
        )}

        {isFull && (
          <div className="text-center py-4">
            <p className="text-gray-500 mb-4">Dieses Event ist leider ausgebucht.</p>
            <Link href="/events" className="btn-outline w-full justify-center">
              Andere Events entdecken
            </Link>
          </div>
        )}

        {/* Trust Signals */}
        <div className="mt-5 pt-5 border-t border-gray-100 space-y-2">
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <Shield className="w-4 h-4 text-green-500" />
            <span>Sichere Zahlung via Stripe · SSL-verschlüsselt</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <span className="text-green-500">✓</span>
            <span>Verifizierter Gastgeber</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <span className="text-green-500">✓</span>
            <span>Kostenlose Stornierung bis 48h vor dem Event</span>
          </div>
        </div>
      </div>
    </div>
  )
}
