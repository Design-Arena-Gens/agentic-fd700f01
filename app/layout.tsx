import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NewsAgent - Your AI News Aggregator',
  description: 'Stay informed with curated news from around the world',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
