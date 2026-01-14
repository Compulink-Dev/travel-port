import React from 'react'
import Image from 'next/image'

const partners = [
  {
    name: 'Emirates',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/2560px-Emirates_logo.svg.png',
  },
  {
    name: 'British Airways',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/British_Airways_Logo.svg/2560px-British_Airways_Logo.svg.png',
  },
  {
    name: 'South African Airways',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/02/South_African_Airways_logo_2019.svg/2560px-South_African_Airways_logo_2019.svg.png',
  },
  {
    name: 'Ethiopian Airlines',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Ethiopian_Airlines_Logo.svg/2560px-Ethiopian_Airlines_Logo.svg.png',
  },
  {
    name: 'Kenya Airways',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/4b/Kenya_Airways_Logo.svg/2560px-Kenya_Airways_Logo.svg.png',
  },
  {
    name: 'RwandAir',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/RwandAir_logo.svg/2560px-RwandAir_logo.svg.png',
  },
  {
    name: 'Air Mauritius',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Air_Mauritius_logo.svg/2560px-Air_Mauritius_logo.svg.png',
  },
  {
    name: 'IATA',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/IATA_logo.svg/2560px-IATA_logo.svg.png',
  },
]

const Partners = () => {
  return (
    <section className="section-padding py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Leading Partners
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {`We partner with the world's top airlines and travel providers`}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div
                className="h-12 w-full bg-contain bg-center bg-no-repeat opacity-60 hover:opacity-100 transition-opacity"
                style={{
                  backgroundImage: `url(${partner.logo})`,
                  filter: 'grayscale(100%)',
                }}
                title={partner.name}
              />
            </div>
          ))}
        </div>

        {/* App Download CTA */}
        <div className="mt-16 bg-gradient-to-r from-gray-900 to-[var(--dark)] rounded-2xl p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <h3 className="text-2xl font-bold text-white mb-4">Travel Better with Our App</h3>
              <p className="text-gray-300 mb-6">
                Download our mobile app for exclusive deals, easy booking, and 24/7 support on the
                go.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://play.google.com/store/apps/details?id=com.Travel Port.Travel Port"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <span className="text-2xl">📱</span>
                  Google Play
                </a>
                <a
                  href="https://apps.apple.com/us/app/Travel Port/id6744955496"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <span className="text-2xl">🍎</span>
                  App Store
                </a>
              </div>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-[var(--accent)] rounded-full opacity-20 animate-pulse" />
                <div className="relative bg-white p-6 rounded-2xl shadow-2xl max-w-xs">
                  <div className="text-center">
                    <div className="text-4xl mb-4">✈️</div>
                    <div className="font-bold text-gray-900 mb-2">Travel Port App</div>
                    <div className="text-gray-600 text-sm">Book flights, hotels & more</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Partners
