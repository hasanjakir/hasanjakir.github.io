import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jakir Hasan',
  description: 'A Dreamer',
  generator: '',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
