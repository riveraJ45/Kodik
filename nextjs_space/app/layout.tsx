
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as SonnerToaster } from 'sonner'
import FloatingCTA from '@/components/floating-cta'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: 'Кодик - Онлайн школа программирования для детей 8-14 лет',
  description: 'Индивидуальные онлайн занятия программированием для детей. Scratch, Python, создание игр, веб-разработка и многое другое. Уроки по 50 минут с профессиональными преподавателями.',
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Кодик - Онлайн школа программирования для детей',
    description: 'Индивидуальные онлайн занятия программированием для детей 8-14 лет',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <FloatingCTA />
          <Toaster />
          <SonnerToaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
