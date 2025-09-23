import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { DollarSign, Clock, MapPin, Star, Truck, Users, TrendingUp, Shield } from "lucide-react"

export default function DriverPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-cream to-orange-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-amber-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-amber-600 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-serif font-bold bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">
              QuickBite Driver
            </span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-amber-800 hover:text-orange-600 transition-colors font-medium">
              Order Food
            </Link>
            <Link href="/restaurant" className="text-amber-800 hover:text-orange-600 transition-colors font-medium">
              Restaurant Partner
            </Link>
            <Button
              asChild
              variant="outline"
              className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
            >
              <Link href="/auth/driver/signin">Driver Sign In</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-6 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 hover:bg-amber-100 border-amber-200">
              💰 Earn up to $25/hour
            </Badge>
            <h1 className="text-5xl font-serif font-bold text-amber-900 mb-6 leading-tight">
              Drive and earn
              <span className="bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                {" "}
                on your schedule
              </span>
            </h1>
            <p className="text-xl text-amber-700 mb-8 leading-relaxed">
              Join thousands of drivers earning money by delivering food. Set your own hours, work when you want, and
              get paid weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white px-8 py-6 text-lg shadow-lg font-medium"
              >
                <Link href="/auth/driver/signin">Start Driving</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
              >
                <Link href="#requirements">View Requirements</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl shadow-2xl p-8 text-white text-center">
              <Truck className="w-24 h-24 mx-auto mb-4 opacity-90" />
              <h3 className="text-2xl font-serif font-bold mb-2">Drive With Us</h3>
              <p className="text-amber-100">Premium delivery experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Earnings */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold mb-4 text-amber-900">Maximize Your Earnings</h2>
          <p className="text-amber-700 max-w-2xl mx-auto">
            Our drivers earn competitive rates with multiple ways to increase their income
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2 text-amber-900">$18-25/hr</h3>
              <p className="text-amber-700">Average hourly earnings including tips</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2 text-amber-900">+$5 Bonus</h3>
              <p className="text-amber-700">Peak hour bonuses during busy times</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2 text-amber-900">100% Tips</h3>
              <p className="text-amber-700">Keep all tips from satisfied customers</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Requirements */}
      <section id="requirements" className="container mx-auto px-4 py-16">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-amber-200/50">
          <h2 className="text-3xl font-serif font-bold text-center mb-12 text-amber-900">Driver Requirements</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-amber-900">Age Requirement</h3>
                  <p className="text-amber-700">Must be 18 years or older</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Truck className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-amber-900">Vehicle</h3>
                  <p className="text-amber-700">Car, bike, or scooter in good condition</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-amber-900">License</h3>
                  <p className="text-amber-700">Valid drivers license and insurance</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-amber-900">Location</h3>
                  <p className="text-amber-700">Available in your city</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Clock className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-amber-900">Availability</h3>
                  <p className="text-amber-700">Flexible schedule, work when you want</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Star className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-amber-900">Background Check</h3>
                  <p className="text-amber-700">Clean driving record required</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white px-8 py-6 text-lg shadow-lg font-medium"
            >
              <Link href="/auth/driver/signin">Apply to Drive</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-800 text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg flex items-center justify-center shadow-lg">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-serif font-bold">QuickBite Driver</span>
            </div>
            <p className="text-amber-200 mb-6">Join the QuickBite driver community and start earning today!</p>
            <div className="flex justify-center space-x-6">
              <Link href="/terms" className="text-amber-200 hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/privacy" className="text-amber-200 hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/customer-service" className="text-amber-200 hover:text-white transition-colors">
                Support
              </Link>
            </div>
            <div className="border-t border-amber-700 mt-8 pt-8">
              <p className="text-amber-200">&copy; 2025 QuickBite. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
