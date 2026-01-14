import React from 'react'
import Hero from '@/components/hero'
import ServicesSection from '@/components/service-station'
import PopularDestinations from '@/components/popular-destination'
import FeaturedApartments from '@/components/featured-apartment'
import TravelPackages from '@/components/travel-package'
import WhyChooseUs from '@/components/why-choose'
import BlogSection from '@/components/blog-section'
import Partners from '@/components/partners'

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <ServicesSection />
      <PopularDestinations />
      <FeaturedApartments />
      <TravelPackages />
      <WhyChooseUs />
      <BlogSection />
      <Partners />
    </div>
  )
}
