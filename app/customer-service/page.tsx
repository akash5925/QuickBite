import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MessageCircle, Clock, Utensils } from "lucide-react"
import Link from "next/link"

export default function CustomerServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 to-warm-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-warm-200/20 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-warm-600 to-warm-700 rounded-xl flex items-center justify-center shadow-lg">
              <Utensils className="w-6 h-6 text-cream-50" />
            </div>
            <span className="text-3xl font-serif font-bold bg-gradient-to-r from-warm-700 to-warm-800 bg-clip-text text-transparent">
              QuickBite
            </span>
          </Link>
          <Button asChild variant="outline" className="border-warm-200 text-warm-700 hover:bg-warm-50 bg-transparent">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-warm-900 mb-6">Customer Service</h1>
          <p className="text-xl text-warm-700 max-w-3xl mx-auto leading-relaxed">
            We are here to help! Get in touch with our support team for any questions or concerns.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          <div className="space-y-6">
            <Card className="border-warm-200/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-warm-500 to-warm-600 rounded-lg flex items-center justify-center">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-serif text-warm-900">Phone Support</span>
                </CardTitle>
                <CardDescription className="text-warm-600">Speak directly with our support team</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-warm-900 mb-2">1-800-QUICKBITE</p>
                <p className="text-warm-600 mb-4">Available 24/7</p>
                <Button className="w-full bg-gradient-to-r from-warm-600 to-warm-700 hover:from-warm-700 hover:to-warm-800 shadow-md">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </CardContent>
            </Card>

            <Card className="border-warm-200/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-serif text-warm-900">Live Chat</span>
                </CardTitle>
                <CardDescription className="text-warm-600">Get instant help through chat</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-warm-600 mb-4">Average response time: 2 minutes</p>
                <Button className="w-full bg-transparent" variant="outline">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Start Chat
                </Button>
              </CardContent>
            </Card>

            <Card className="border-warm-200/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-lg flex items-center justify-center">
                    <Mail className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-serif text-warm-900">Email Support</span>
                </CardTitle>
                <CardDescription className="text-warm-600">Send us a detailed message</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-warm-600 mb-4">support@quickbite.com</p>
                <p className="text-sm text-warm-500 mb-4">Response within 24 hours</p>
                <Button className="w-full bg-transparent" variant="outline">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>
              </CardContent>
            </Card>

            <Card className="border-warm-200/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-gold-500 to-gold-600 rounded-lg flex items-center justify-center">
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-serif text-warm-900">Support Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-warm-600">Phone Support:</span>
                    <span className="font-medium text-warm-900">24/7</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-warm-600">Live Chat:</span>
                    <span className="font-medium text-warm-900">6 AM - 12 AM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-warm-600">Email:</span>
                    <span className="font-medium text-warm-900">24/7</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-warm-200/50 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-serif text-2xl text-warm-900">Send us a Message</CardTitle>
                <CardDescription className="text-warm-600">
                  Fill out the form below and we will get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-warm-700 font-medium">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="Your first name"
                        className="border-warm-200 focus:border-warm-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-warm-700 font-medium">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Your last name"
                        className="border-warm-200 focus:border-warm-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-warm-700 font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="border-warm-200 focus:border-warm-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-warm-700 font-medium">
                      Phone Number (Optional)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Your phone number"
                      className="border-warm-200 focus:border-warm-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="userType" className="text-warm-700 font-medium">
                      I am a
                    </Label>
                    <Select>
                      <SelectTrigger className="border-warm-200 focus:border-warm-400">
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="customer">Customer</SelectItem>
                        <SelectItem value="driver">Driver</SelectItem>
                        <SelectItem value="restaurant">Restaurant Partner</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-warm-700 font-medium">
                      Issue Category
                    </Label>
                    <Select>
                      <SelectTrigger className="border-warm-200 focus:border-warm-400">
                        <SelectValue placeholder="Select issue category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="order">Order Issues</SelectItem>
                        <SelectItem value="payment">Payment Problems</SelectItem>
                        <SelectItem value="delivery">Delivery Issues</SelectItem>
                        <SelectItem value="account">Account Problems</SelectItem>
                        <SelectItem value="technical">Technical Issues</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="orderNumber" className="text-warm-700 font-medium">
                      Order Number (if applicable)
                    </Label>
                    <Input
                      id="orderNumber"
                      placeholder="e.g., #12345"
                      className="border-warm-200 focus:border-warm-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-warm-700 font-medium">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      placeholder="Brief description of your issue"
                      className="border-warm-200 focus:border-warm-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-warm-700 font-medium">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Please provide detailed information about your issue..."
                      className="min-h-[120px] border-warm-200 focus:border-warm-400"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-warm-600 to-warm-700 hover:from-warm-700 hover:to-warm-800 shadow-md"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-4xl font-serif font-bold text-center mb-16 text-warm-900">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-warm-200/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-serif text-warm-900">How do I track my order?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-warm-700 leading-relaxed">
                  You can track your order in real-time through our app or website. You will receive SMS and email
                  updates with your driver's location and estimated delivery time.
                </p>
              </CardContent>
            </Card>

            <Card className="border-warm-200/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-serif text-warm-900">What if my order is late?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-warm-700 leading-relaxed">
                  If your order is significantly delayed, you will receive automatic updates. Contact our support team
                  for assistance, and we may offer credits or refunds for late deliveries.
                </p>
              </CardContent>
            </Card>

            <Card className="border-warm-200/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-serif text-warm-900">How do I become a driver?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-warm-700 leading-relaxed">
                  Visit our QuickBite Driver page to sign up. You'll need a valid driver's license, vehicle insurance,
                  and pass a background check. The process typically takes 3-5 business days.
                </p>
              </CardContent>
            </Card>

            <Card className="border-warm-200/50 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-serif text-warm-900">How can restaurants join QuickBite?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-warm-700 leading-relaxed">
                  Restaurants can sign up through our QuickBite Restaurant page. You'll need business documentation and
                  food service licenses. Our team will guide you through the onboarding process.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
