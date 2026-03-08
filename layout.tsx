import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: {
    default: 'Gemeinsam Essen – Authentische Dinner-Events bei Gastgebern',
    template: '%s | Gemeinsam Essen',
  },
  description:
    'Entdecke einzigartige Dinner-Events bei Gastgebern in deiner Stadt. Gutes Essen. Neue Leute. Echte Momente. Jetzt buchen!',
  keywords: [
    'Social Dining',
    'Dinner Events',
    'Gastgeber',
    'Essen',
    'Berlin',
    'München',
    'Hamburg',
    'Gemeinsam essen',
    'Dinner Party',
  ],
  authors: [{ name: 'Gemeinsam Essen' }],
  creator: 'Gemeinsam Essen',
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'Gemeinsam Essen',
    title: 'Gemeinsam Essen – Schmeckt besser zusammen',
    description:
      'Entdecke einzigartige Dinner-Events bei Gastgebern in deiner Stadt. Gutes Essen. Neue Leute. Echte Momente.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Gemeinsam Essen',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gemeinsam Essen – Schmeckt besser zusammen',
    description: 'Entdecke einzigartige Dinner-Events bei Gastgebern in deiner Stadt.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAFAFA]">{children}</body>
    </html>
  )
}
