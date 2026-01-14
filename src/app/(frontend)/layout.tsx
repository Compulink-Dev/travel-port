import React from 'react'
import './styles.css'
import { Inter } from 'next/font/google'
import Header from '@/components/header'
import Footer from '@/components/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Travel Port - Travel & Tour: Book Flights, Hotels, & Tours Easily',
  description:
    'Discover seamless travel planning with our one-stop booking platform. Book affordable flights, reserve charming accommodations, rent vehicles, and explore unique apartments.',
  keywords: 'flights, hotels, travel packages, vehicle hire, bus tickets, airport shuttle',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
