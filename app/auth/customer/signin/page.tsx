import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { AuthForm } from "@/components/auth/auth-form"
import { Utensils } from "lucide-react"

export default async function CustomerSignInPage() {
  const session = await auth()

  if (session?.user) {
    const userRole = session.user.role.toLowerCase()
    redirect(`/${userRole}/dashboard`)
  }

  return (
    <div className="min-h-screen hero-gradient flex items-center justify-center py-12 container-padding">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-16 items-center">
        {/* Left side - Branding */}
        <div className="hidden lg:block space-y-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 luxury-gradient rounded-3xl flex items-center justify-center elegant-shadow">
              <Utensils className="w-8 h-8 text-white" />
            </div>
            <span className="text-5xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              QuickBite
            </span>
          </div>
          <div className="space-y-6">
            <h1 className="text-4xl font-serif font-bold text-foreground leading-tight">
              Experience Culinary Excellence
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join thousands of food lovers who trust QuickBite for premium dining experiences delivered with elegance
              and speed.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 luxury-gradient rounded-full"></div>
                <span className="text-muted-foreground">Premium restaurant selection</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 luxury-gradient rounded-full"></div>
                <span className="text-muted-foreground">Lightning-fast delivery</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 luxury-gradient rounded-full"></div>
                <span className="text-muted-foreground">Exceptional customer service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Auth Form */}
        <div className="flex justify-center">
          <AuthForm userType="customer" />
        </div>
      </div>
    </div>
  )
}
