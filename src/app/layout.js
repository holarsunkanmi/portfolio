import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './globals.css'
import { themeScript } from '@/lib/themeScript'

export const metadata = {
  title: 'Mubarak Asude | Frontend Engineer',
  description: 'Mubarak Asude is a frontend engineer in Lagos building fast, accessible web applications with React and Next.js.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Mubarak Asude | Frontend Engineer',
    description: 'Frontend engineer in Lagos building fast, accessible web applications with React and Next.js.',
    images: ['/projects/store.webp'],
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#0b1220',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript('portfolio:theme') }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
