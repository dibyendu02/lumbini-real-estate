import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Lumbini Real Estate — Nepal\'s Premium Property Partner',
    template: '%s | Lumbini Real Estate',
  },
  description:
    'Lumbini Real Estate is Nepal\'s most trusted property consultancy — offering premium buy, sell, rental, and investment services across all provinces of Nepal.',
  keywords: [
    'real estate Nepal',
    'property Nepal',
    'buy property Nepal',
    'land Nepal',
    'Lumbini real estate',
    'Kathmandu property',
    'Nepal housing',
    'property investment Nepal',
  ],
  authors: [{ name: 'Lumbini Real Estate' }],
  creator: 'Lumbini Real Estate',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Lumbini Real Estate',
    title: 'Lumbini Real Estate — Nepal\'s Premium Property Partner',
    description:
      'Discover exceptional properties across Nepal with Lumbini Real Estate — your trusted partner for buying, selling, and investing in prime real estate.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumbini Real Estate',
    description: 'Nepal\'s Premium Property Partner',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
