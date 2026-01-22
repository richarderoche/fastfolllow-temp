import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

export const metadata: Metadata = {
  title: 'FastFollow Post',
  description:
    'FastFollow is a commercial post-production house specializing in editorial, finishing, and fast, flexible support for advertising agencies and brands.',
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
}

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '600'],
  variable: '--font-poppins',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={poppins.className}>
      <body className="antialiased min-w-[320px] bg-black text-white font-sans min-h-screen">
        {children}
      </body>
    </html>
  )
}
