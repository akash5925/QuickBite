import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Store, TrendingUp, Users, Clock, BarChart3, Smartphone, Headphones, Award } from "lucide-react"

export default async function RestaurantPage() {
  const session = await auth()

  // If the user is logged in and is a restaurant, redirect to their dashboard
  if (session?.user?.role === "RESTAURANT") {
    redirect("/restaurant/dashboard")
  }

  // If they are logged in but not a restaurant, redirect to a generic unauthorized page
  if (session?.user) {
    redirect("/unauthorized")
  }

  // If not logged in, show a landing page to sign in or register
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-cream to-orange-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-amber-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-amber-600 to-orange-500 rounded-lg flex items-center justify-center shadow-lg">
              <Store className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-serif font-bold bg-gradient-to-r from-amber-700 to-orange-600 bg-clip-text text-transparent">
              QuickBite Restaurant
            </span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-amber-800 hover:text-orange-600 transition-colors font-medium">
              Order Food
            </Link>
            <Link href="/driver" className="text-amber-800 hover:text-orange-600 transition-colors font-medium">
              Become a Driver
            </Link>
            <Button
              asChild
              variant="outline"
              className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
            >
              <Link href="/auth/restaurant/signin">Restaurant Sign In</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-6 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 hover:bg-amber-100 border-amber-200">
              🚀 Grow your business by 40%
            </Badge>
            <h1 className="text-5xl font-serif font-bold text-amber-900 mb-6 leading-tight">
              Partner with us and
              <span className="bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
                {" "}
                reach more customers
              </span>
            </h1>
            <p className="text-xl text-amber-700 mb-8 leading-relaxed">
              Join thousands of restaurants growing their business with our delivery platform. Increase your revenue and
              reach new customers today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white px-8 py-6 text-lg shadow-lg font-medium"
              >
                <Link href="/auth/restaurant/signin">Get Started</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg bg-transparent border-amber-300 text-amber-700 hover:bg-amber-50"
              >
                <Link href="#benefits">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl shadow-2xl p-8 text-white text-center">
              <Store className="w-24 h-24 mx-auto mb-4 opacity-90" />
              <h3 className="text-2xl font-serif font-bold mb-2">Partner With Us</h3>
              <p className="text-amber-100">Premium restaurant platform</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold mb-4 text-amber-900">Why Partner With Us?</h2>
          <p className="text-amber-700 max-w-2xl mx-auto">
            We provide everything you need to succeed in the delivery business
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2 text-amber-900">Increase Revenue</h3>
              <p className="text-amber-700">Average 40% increase in sales within first month</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2 text-amber-900">New Customers</h3>
              <p className="text-amber-700">Reach millions of hungry customers in your area</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-serif font-semibold mb-2 text-amber-900">Analytics</h3>
              <p className="text-amber-700">Detailed insights to optimize your menu and pricing</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-amber-200/50">
          <h2 className="text-3xl font-serif font-bold text-center mb-12 text-amber-900">Everything You Need</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-semibold mb-2 text-amber-900">Easy Setup</h3>
              <p className="text-amber-700 text-sm">Get online in minutes with our simple onboarding</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2 text-amber-900">Real-time Orders</h3>
              <p className="text-amber-700 text-sm">Receive and manage orders instantly</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2 text-amber-900">24/7 Support</h3>
              <p className="text-amber-700 text-sm">Get help whenever you need it</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2 text-amber-900">Marketing Tools</h3>
              <p className="text-amber-700 text-sm">Promote your restaurant to more customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-serif font-bold text-center mb-12 text-amber-900">Success Stories</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Mario's Pizza", increase: "45%", quote: "Our delivery orders increased by 45% in just 2 months!" },
            { name: "Sakura Sushi", increase: "60%", quote: "Best decision we made for our business growth." },
            { name: "Burger Palace", increase: "35%", quote: "The platform is easy to use and customers love it." },
          ].map((story, index) => (
            <Card key={index} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="text-3xl font-serif font-bold text-amber-600 mb-2">+{story.increase}</div>
                  <div className="text-sm text-amber-700">Revenue Increase</div>
                </div>
                <blockquote className="text-amber-800 italic mb-4">"{story.quote}"</blockquote>
                <div className="font-semibold text-center text-amber-900">{story.name}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-amber-600 to-orange-500 rounded-2xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl font-serif font-bold mb-4">Ready to Grow Your Restaurant?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of restaurants already growing with our platform</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-amber-700 hover:bg-cream px-8 py-6 text-lg font-medium shadow-lg"
            >
              <Link href="/auth/restaurant/signin">Start Your Journey</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-amber-700 px-8 py-6 text-lg bg-transparent font-medium"
            >
              <Link href="/customer-service">Contact Sales</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg flex items-center justify-center shadow-lg">
                  <Store className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-serif font-bold">QuickBite Restaurant</span>
              </div>
              <p className="text-amber-200">Helping restaurants grow their business through delivery partnerships.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Restaurants</h3>
              <ul className="space-y-2 text-amber-200">
                <li>
                  <Link href="/auth/restaurant/signin" className="hover:text-white">
                    Get Started
                  </Link>
                </li>
                <li>
                  <Link href="#benefits" className="hover:text-white">
                    Benefits
                  </Link>
                </li>
                <li>
                  <Link href="/customer-service" className="hover:text-white">
                    Support
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-amber-200">
                <li>
                  <Link href="/" className="hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/customer-service" className="hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-amber-200">
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-amber-700 mt-8 pt-8 text-center text-amber-200">
            <p>&copy; 2025 QuickBite. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
