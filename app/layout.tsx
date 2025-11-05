import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://nareshsilla.com'),
  title: 'Naresh Silla - AI Product Manager | Transforming Prototypes into Revenue',
  description: 'Product Manager specializing in AI and ML. Delivered +$30M revenue impact, 18% DAU growth, and 5× productivity gains. Expert in transforming GenAI prototypes into production products.',
  keywords: ['Product Manager', 'AI', 'Machine Learning', 'GenAI', 'Product Strategy', 'Tech PM'],
  authors: [{ name: 'Naresh Silla' }],
  creator: 'Naresh Silla',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nareshsilla.com',
    title: 'Naresh Silla - AI Product Manager',
    description: 'Transforming Generative AI and ML prototypes into revenue-driving products',
    siteName: 'Naresh Silla Portfolio',
    images: [
      {
        url: '/images/rookie-award.png',
        width: 1200,
        height: 630,
        alt: 'Naresh Silla - AI Product Manager',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Naresh Silla - AI Product Manager',
    description: 'Transforming GenAI prototypes into production products with measurable impact',
    images: ['/images/rookie-award.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body className={GeistSans.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
