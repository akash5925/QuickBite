import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Star, Clock, Facebook, Twitter, Instagram, Award, Utensils, Shield, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen hero-gradient">
      <nav className="glass-effect sticky top-0 z-50 elegant-shadow">
        <div className="container mx-auto container-padding py-6 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 luxury-gradient rounded-2xl flex items-center justify-center elegant-shadow">
              <Utensils className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              QuickBite
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-10">
            <Link
              href="/driver"
              className="text-muted-foreground hover:text-primary transition-colors font-medium text-lg"
            >
              For Drivers
            </Link>
            <Link
              href="/restaurant"
              className="text-muted-foreground hover:text-primary transition-colors font-medium text-lg"
            >
              For Restaurants
            </Link>
            <Link
              href="/customer-service"
              className="text-muted-foreground hover:text-primary transition-colors font-medium text-lg"
            >
              Support
            </Link>
            <Button
              asChild
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent quickbite-button"
            >
              <Link href="/auth/customer/signin">Sign In</Link>
            </Button>
          </div>
        </div>
      </nav>

      <section className="container mx-auto container-padding section-spacing">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 animate-fade-in">
            <Badge className="bg-accent/10 text-accent hover:bg-accent/20 border-accent/20 px-6 py-2 text-base font-medium">
              Premium Culinary Experience
            </Badge>
            <h1 className="text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight">
              Exquisite Flavors
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Delivered with Elegance
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              Experience culinary excellence with our curated selection of premium restaurants and lightning-fast
              delivery service
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Button
                asChild
                size="lg"
                className="luxury-gradient hover:opacity-90 text-white quickbite-button text-lg elegant-shadow"
              >
                <Link href="/auth/customer/signin">Start Your Journey</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground quickbite-button text-lg bg-transparent"
              >
                <Link href="#menu">Explore Menu</Link>
              </Button>
            </div>
          </div>

          <div className="relative animate-slide-up">
            <div className="w-full max-w-lg mx-auto relative">
              <div className="absolute inset-0 luxury-gradient rounded-3xl opacity-20 blur-3xl"></div>
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden elegant-shadow">
                <img
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=600&fit=crop"
                  alt="Gourmet Cuisine"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 quickbite-card p-4">
                <div className="flex items-center space-x-3">
                  <Star className="w-6 h-6 text-accent fill-current" />
                  <span className="font-semibold text-lg">4.9</span>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 quickbite-card p-4">
                <div className="flex items-center space-x-3">
                  <Clock className="w-6 h-6 text-primary" />
                  <span className="font-semibold text-lg">15 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto container-padding section-spacing">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-foreground mb-6">Our Promise</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Excellence in every aspect of your culinary journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          <Card className="quickbite-card border-0 animate-fade-in">
            <CardContent className="p-10 text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <Zap className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-semibold mb-4 text-foreground">Lightning Fast</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Experience the fastest delivery in the city with our optimized logistics network
              </p>
            </CardContent>
          </Card>

          <Card className="quickbite-card border-0 animate-fade-in">
            <CardContent className="p-10 text-center">
              <div className="w-24 h-24 bg-accent/20 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <Shield className="w-12 h-12 text-accent" />
              </div>
              <h3 className="text-2xl font-serif font-semibold mb-4 text-foreground">Premium Quality</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Curated selection of the finest restaurants ensuring exceptional quality every time
              </p>
            </CardContent>
          </Card>

          <Card className="quickbite-card border-0 animate-fade-in">
            <CardContent className="p-10 text-center">
              <div className="w-24 h-24 bg-green-100 rounded-3xl flex items-center justify-center mx-auto mb-8">
                <Award className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-2xl font-serif font-semibold mb-4 text-foreground">Award Winning</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Recognized for excellence in service and customer satisfaction across the industry
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="menu" className="container mx-auto container-padding section-spacing">
        <div className="text-center mb-16">
          <Badge className="bg-primary/10 text-primary mb-6 px-6 py-2 text-base font-medium">CURATED SELECTION</Badge>
          <h2 className="text-5xl font-serif font-bold text-foreground mb-6">Culinary Excellence</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover handpicked dishes from the city's most celebrated restaurants
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            {[
              { name: "Artisan Burgers", icon: "🍔", active: false },
              { name: "Neapolitan Pizza", icon: "🍕", active: true },
              { name: "French Pastries", icon: "🥐", active: false },
              { name: "Asian Fusion", icon: "🍜", active: false },
              { name: "Gelato & Desserts", icon: "🍦", active: false },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex items-center space-x-6 p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  item.active ? "luxury-gradient text-white elegant-shadow" : "hover:bg-card quickbite-card"
                }`}
              >
                <span className="text-3xl">{item.icon}</span>
                <span className="font-serif font-semibold text-xl">{item.name}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-8">
            <Card className="quickbite-card border-0">
              <div className="aspect-square bg-gray-200 rounded-t-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop"
                  alt="Artisan Pizza"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif font-semibold text-xl mb-2">Truffle Margherita</h3>
                <p className="text-accent font-bold text-2xl mb-2">$24.99</p>
                <p className="text-sm text-muted-foreground">Premium Selection →</p>
              </CardContent>
            </Card>

            <Card className="quickbite-card border-0">
              <div className="aspect-square bg-gray-200 rounded-t-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300&h=300&fit=crop"
                  alt="Gourmet Burger"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif font-semibold text-xl mb-2">Wagyu Deluxe</h3>
                <p className="text-accent font-bold text-2xl mb-2">$32.99</p>
                <p className="text-sm text-muted-foreground">Premium Selection →</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container mx-auto container-padding section-spacing">
        <div className="text-center mb-16">
          <Badge className="bg-accent/10 text-accent mb-6 px-6 py-2 text-base font-medium">TESTIMONIALS</Badge>
          <h2 className="text-5xl font-serif font-bold text-foreground">What Our Clients Say</h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="quickbite-card border-0 p-12">
            <div className="text-center">
              <p className="text-2xl text-muted-foreground mb-10 italic font-serif leading-relaxed">
                "QuickBite has transformed my dining experience. The quality of food and speed of delivery is unmatched.
                Every meal feels like a special occasion."
              </p>
              <div className="flex items-center justify-center space-x-6">
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face"
                  alt="Sarah Mitchell"
                  className="w-16 h-16 rounded-full object-cover elegant-shadow"
                />
                <div className="text-left">
                  <p className="font-serif font-semibold text-xl">Sarah Mitchell</p>
                  <p className="text-muted-foreground">Food Connoisseur</p>
                </div>
              </div>
              <div className="flex justify-center space-x-2 mt-8">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-6 h-6 text-accent fill-current" />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      <footer className="bg-foreground text-background">
        <div className="container mx-auto container-padding section-spacing">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-12 h-12 luxury-gradient rounded-2xl flex items-center justify-center">
                  <Utensils className="w-7 h-7 text-white" />
                </div>
                <span className="text-3xl font-serif font-bold text-accent">QuickBite</span>
              </div>
              <p className="text-muted mb-8 text-lg leading-relaxed">
                Delivering culinary excellence with unmatched speed and premium service quality
              </p>
              <div className="flex space-x-4">
                <Link
                  href="#"
                  className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/30 transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                </Link>
                <Link
                  href="#"
                  className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/30 transition-colors"
                >
                  <Twitter className="w-6 h-6" />
                </Link>
                <Link
                  href="#"
                  className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center hover:bg-primary/30 transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                </Link>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-serif font-semibold mb-8">About</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/about" className="text-muted hover:text-background transition-colors text-lg">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/features" className="text-muted hover:text-background transition-colors text-lg">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/news" className="text-muted hover:text-background transition-colors text-lg">
                    News
                  </Link>
                </li>
                <li>
                  <Link href="/menu" className="text-muted hover:text-background transition-colors text-lg">
                    Menu
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-serif font-semibold mb-8">Company</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/why-quickbite" className="text-muted hover:text-background transition-colors text-lg">
                    Why QuickBite?
                  </Link>
                </li>
                <li>
                  <Link href="/partner" className="text-muted hover:text-background transition-colors text-lg">
                    Partner With Us
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-muted hover:text-background transition-colors text-lg">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-muted hover:text-background transition-colors text-lg">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-serif font-semibold mb-8">Support</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/account" className="text-muted hover:text-background transition-colors text-lg">
                    Account
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="text-muted hover:text-background transition-colors text-lg">
                    Support Center
                  </Link>
                </li>
                <li>
                  <Link href="/feedback" className="text-muted hover:text-background transition-colors text-lg">
                    Feedback
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted hover:text-background transition-colors text-lg">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/accessibility" className="text-muted hover:text-background transition-colors text-lg">
                    Accessibility
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-muted/20 mt-16 pt-12 text-center text-muted">
            <p className="text-lg">&copy; 2025 QuickBite. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
