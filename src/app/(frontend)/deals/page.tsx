// app/deals/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Plane,
  Shield,
  Bell,
  Headphones,
  Zap,
  CheckCircle,
  DollarSign,
  Calendar,
  Users,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

const subscriptionBenefits = [
  { icon: DollarSign, text: 'Exclusive Flight Deals' },
  { icon: Shield, text: 'Priority Booking' },
  { icon: Bell, text: 'Price Drop Alerts' },
  { icon: Headphones, text: '24/7 Premium Support' },
  { icon: Zap, text: 'No Booking Fees' },
  { icon: Plane, text: 'Personalized Recommendations' },
]

const premiumFeatures = [
  'Up to 20% discount on flights, accommodations, and rentals',
  'Dedicated travel concierge',
  'Travel insurance inclusion (basic coverage)',
  'Airport shuttle discount or inclusion (where applicable)',
  'Exclusive member-only packages and getaways',
]

export default function FlightDealsPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check authentication status (you'll need to implement your auth logic)
    const checkAuth = async () => {
      // Your authentication check logic here
      // setIsAuthenticated(true/false)
    }
    checkAuth()
  }, [])

  const handleSubscribeClick = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault()
      // Show login modal or redirect to login
      router.push('/login?redirect=/deals')
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/60 to-green-700/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6 bg-white/20 backdrop-blur-sm text-white">
              <Plane className="mr-2 h-4 w-4" />
              Unlock Premium Benefits
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Exclusive Flight Deals
              <span className="block text-green-300">For Our Premium Members</span>
            </h1>

            <p className="text-xl text-gray-200 mb-8 max-w-2xl">
              Access unbeatable discounts, priority booking, and personalized travel recommendations
              when you subscribe to our premium membership.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="relative z-10 bg-white/10 backdrop-blur-sm border-t border-white/20">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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
      </section>

      {/* Why Subscribe Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Subscribe with Us?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Unlock exclusive flight deals and travel benefits by becoming a subscriber. Our
                premium members enjoy priority access to discounted fares, special promotions, and
                personalized travel recommendations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {subscriptionBenefits.map((benefit, index) => (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-green-100 rounded-lg">
                        <benefit.icon className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{benefit.text}</h3>
                        <p className="text-gray-600">
                          Get access to benefits that make your travel experience seamless and
                          affordable.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 text-green-600 border-green-600">
              Subscription Plans
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Perfect Plan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Select the plan that best fits your travel needs and start saving today.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-green-500 shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
                <CardHeader className="p-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl">Premium Plan</CardTitle>
                      <CardDescription className="text-green-100">
                        For passionate travelers who want the best
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-white text-green-600">
                      Most Popular
                    </Badge>
                  </div>
                </CardHeader>
              </div>

              <CardContent className="p-6">
                <div className="mb-8">
                  <div className="flex items-baseline mb-4">
                    <span className="text-5xl font-bold text-gray-900">$10</span>
                    <span className="text-lg text-gray-500 ml-2">/ annually</span>
                  </div>
                  <p className="text-gray-600 mb-6">
                    Made for the passionate traveler. Unlock the best discounts, VIP services, and
                    exclusive packages globally.
                  </p>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4 mb-8">
                  <h4 className="font-semibold text-lg mb-4">{`What's Included:`}</h4>
                  {premiumFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  onClick={handleSubscribeClick}
                >
                  Subscribe Now
                </Button>

                <p className="text-center text-sm text-gray-500 mt-4">
                  {isAuthenticated
                    ? "You'll be redirected to checkout"
                    : 'Sign in required to subscribe'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-green-600 to-green-700">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Saving on Your Travels?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Join thousands of satisfied travelers who are already enjoying exclusive deals and
              premium benefits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-green-600 hover:bg-gray-100"
                onClick={handleSubscribeClick}
              >
                Subscribe Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
                onClick={() => router.push('/contact')}
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
