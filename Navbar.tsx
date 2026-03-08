'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ChefHat, User, LogIn } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <ChefHat className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-secondary">
              Gemeinsam<span className="text-primary">Essen</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/events"
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Events entdecken
            </Link>
            <Link
              href="/host/create-event"
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Gastgeber werden
            </Link>
            <Link
              href="/wie-es-funktioniert"
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              So funktioniert&apos;s
            </Link>
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="flex items-center gap-2 text-gray-600 hover:text-primary font-medium transition-colors px-4 py-2"
            >
              <LogIn className="w-4 h-4" />
              Einloggen
            </Link>
            <Link href="/registrieren" className="btn-primary text-sm py-2 px-5">
              <User className="w-4 h-4" />
              Registrieren
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Menü öffnen"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <Link
            href="/events"
            className="block py-3 px-4 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors"
            onClick={() => setIsOpen(false)}
          >
            🍽️ Events entdecken
          </Link>
          <Link
            href="/host/create-event"
            className="block py-3 px-4 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors"
            onClick={() => setIsOpen(false)}
          >
            👨‍🍳 Gastgeber werden
          </Link>
          <Link
            href="/wie-es-funktioniert"
            className="block py-3 px-4 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors"
            onClick={() => setIsOpen(false)}
          >
            ❓ So funktioniert&apos;s
          </Link>
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <Link
              href="/login"
              className="btn-secondary text-center"
              onClick={() => setIsOpen(false)}
            >
              Einloggen
            </Link>
            <Link
              href="/registrieren"
              className="btn-primary text-center"
              onClick={() => setIsOpen(false)}
            >
              Kostenlos registrieren
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
