import { Utensils } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function TermsPage() {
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

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-12 border border-warm-200/50">
          <h1 className="text-5xl font-serif font-bold text-warm-900 mb-12">Terms and Conditions</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-warm-600 mb-8 text-lg">
              <strong>Last updated:</strong> December 2024
            </p>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">1. Acceptance of Terms</h2>
              <p className="text-warm-700 mb-4 leading-relaxed">
                By accessing and using QuickBite's services, you accept and agree to be bound by the terms and provision
                of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">2. Service Description</h2>
              <p className="text-warm-700 mb-4 leading-relaxed">
                QuickBite is a platform that connects customers with local restaurants and independent delivery drivers.
                We facilitate food ordering and delivery services but do not directly prepare food or employ delivery
                drivers.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">3. User Accounts</h2>
              <div className="text-warm-700 space-y-4">
                <p className="leading-relaxed">
                  When you create an account with us, you must provide information that is accurate, complete, and
                  current at all times.
                </p>
                <p className="leading-relaxed">
                  You are responsible for safeguarding the password and for all activities that occur under your
                  account.
                </p>
                <p className="leading-relaxed">
                  You must notify us immediately upon becoming aware of any breach of security or unauthorized use of
                  your account.
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">4. Orders and Payments</h2>
              <div className="text-warm-700 space-y-4">
                <p className="leading-relaxed">
                  All orders are subject to acceptance by the restaurant and availability of delivery drivers.
                </p>
                <p className="leading-relaxed">
                  Prices are set by individual restaurants and may change without notice.
                </p>
                <p className="leading-relaxed">Payment is processed at the time of order placement.</p>
                <p className="leading-relaxed">
                  Delivery fees, service fees, and tips are clearly displayed before order confirmation.
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">5. Driver Terms</h2>
              <div className="text-warm-700 space-y-4">
                <p className="leading-relaxed">Drivers are independent contractors, not employees of QuickBite.</p>
                <p className="leading-relaxed">
                  Drivers must maintain valid licenses, insurance, and vehicle registration.
                </p>
                <p className="leading-relaxed">Background checks are required for all drivers.</p>
                <p className="leading-relaxed">Drivers must comply with all local traffic laws and regulations.</p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">6. Restaurant Partner Terms</h2>
              <div className="text-warm-700 space-y-4">
                <p className="leading-relaxed">Restaurants must maintain all required licenses and permits.</p>
                <p className="leading-relaxed">Food safety and quality standards must be maintained at all times.</p>
                <p className="leading-relaxed">Menu information and pricing must be kept current and accurate.</p>
                <p className="leading-relaxed">Commission fees apply to all orders processed through the platform.</p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">7. Cancellations and Refunds</h2>
              <div className="text-warm-700 space-y-4">
                <p className="leading-relaxed">
                  Orders may be cancelled before restaurant confirmation without charge.
                </p>
                <p className="leading-relaxed">
                  Refunds for cancelled orders will be processed within 3-5 business days.
                </p>
                <p className="leading-relaxed">
                  Issues with food quality should be reported within 24 hours of delivery.
                </p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">8. Privacy and Data Protection</h2>
              <p className="text-warm-700 mb-4 leading-relaxed">
                Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the
                Service, to understand our practices.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">9. Limitation of Liability</h2>
              <p className="text-warm-700 mb-4 leading-relaxed">
                QuickBite shall not be liable for any indirect, incidental, special, consequential, or punitive damages,
                including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">10. Changes to Terms</h2>
              <p className="text-warm-700 mb-4 leading-relaxed">
                We reserve the right to modify or replace these Terms at any time. If a revision is material, we will
                try to provide at least 30 days notice prior to any new terms taking effect.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-warm-900 mb-6">11. Contact Information</h2>
              <div className="text-warm-700 space-y-3">
                <p className="leading-relaxed">
                  If you have any questions about these Terms and Conditions, please contact us:
                </p>
                <p className="leading-relaxed">Email: legal@quickbite.com</p>
                <p className="leading-relaxed">Phone: 1-800-QUICKBITE</p>
                <p className="leading-relaxed">Address: 123 QuickBite Street, San Francisco, CA 94105</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
