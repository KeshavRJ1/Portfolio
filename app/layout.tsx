import type { Metadata, Viewport } from 'next'
import { Inter, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: '--font-fira-code'
})

export const metadata: Metadata = {
  title: 'Keshav Joshi | AI/ML Developer & Full-Stack Enthusiast',
  description: 'Portfolio of Keshav Joshi - Computer Engineering (AI/ML) student and aspiring full-stack developer. Building intelligent systems and real-world solutions.',
  keywords: ['AI', 'ML', 'Machine Learning', 'Full Stack Developer', 'Python', 'Web Development', 'Portfolio'],
  authors: [{ name: 'Keshav Joshi' }],
  creator: 'Keshav Joshi',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B132B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-[#0B132B]">
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
