import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ErrorBoundary from '@/components/ErrorBoundary'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Team Scheduler - Professional Team Management Solution',
  description: 'Enterprise-grade team scheduling and task management application built with Next.js, TypeScript, and Tailwind CSS. Features responsive design, real-time updates, and intuitive job assignment.',
  keywords: ['team scheduler', 'task management', 'team management', 'scheduling app', 'Next.js', 'TypeScript'],
  authors: [{ name: 'Team Scheduler Development Team' }],
  creator: 'Team Scheduler',
  publisher: 'Team Scheduler',
  robots: 'index, follow',
  openGraph: {
    title: 'Team Scheduler - Professional Team Management Solution',
    description: 'Enterprise-grade team scheduling and task management application',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Team Scheduler - Professional Team Management Solution',
    description: 'Enterprise-grade team scheduling and task management application',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#3b82f6',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="application-name" content="Team Scheduler" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Team Scheduler" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  )
} 