import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  weight: ['400', '500', '600', '700', '900'],
})

export const metadata: Metadata = {
  title: {
    default: 'Biteo — Panel de Restaurante',
    template: '%s | Biteo',
  },
  description: 'Panel de administración para restaurantes en Biteo.',
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  robots: { index: false, follow: false },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={outfit.variable}>
      <body className="font-outfit antialiased min-h-screen bg-bg-dark">
        {children}
      </body>
    </html>
  )
}
