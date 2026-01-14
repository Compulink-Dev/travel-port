'use client'

import React, { useState } from 'react'
import { Search, Calendar, Users, Plane } from 'lucide-react'
import BookingTabs from './booking-tabs'

const Hero = () => {
  return (
    <section className="relative min-h-[80vh]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent z-10" />
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 section-padding w-full pt-20 pb-32">
        {' '}
        {/* Added padding top and bottom */}
        <div className="max-w-6xl mx-auto">
          {/* Hero text */}
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Plane className="text-white" size={18} />
              <span className="text-white text-sm">Explore, Dream, Discover</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Travel The World
              <span className="text-[var(--accent)] block">With Confidence</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Your trusted partner for flights, accommodation, vehicle hire, and unforgettable
              travel experiences across Africa and beyond.
            </p>
          </div>

          {/* Booking Widget */}
          <div className="max-w-4xl bg-white rounded-2xl shadow-2xl p-6 mt-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Find Your Perfect Journey</h2>
              <p className="text-gray-600">
                Search and compare prices across 500+ airlines and 1M+ properties
              </p>
            </div>
            <BookingTabs />
          </div>
        </div>
      </div>

      {/* Stats - Positioned below the content */}
      <div className="relative z-20 -mt-16">
        {' '}
        {/* Changed from absolute to relative with negative margin */}
        <div className="bg-white/10 backdrop-blur-sm py-6">
          <div className="max-w-6xl mx-auto section-padding">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-gray-200">Airlines</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">1M+</div>
                <div className="text-gray-200">Properties</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-gray-200">Support</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">150+</div>
                <div className="text-gray-200">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
