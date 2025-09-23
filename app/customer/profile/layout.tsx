"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession } from "next-auth/react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Clock, CreditCard, MapPin, Shield, Settings, Bell, ArrowLeft, Menu, X, Utensils } from "lucide-react"
import { cn } from "@/lib/utils"

const navigationItems = [
  {
    href: "/customer/profile",
    label: "Profile Information",
    icon: User,
  },
  {
    href: "/customer/profile/orders",
    label: "Order History",
    icon: Clock,
  },
  {
    href: "/customer/profile/payment",
    label: "Payment Methods",
    icon: CreditCard,
  },
  {
    href: "/customer/profile/addresses",
    label: "Addresses",
    icon: MapPin,
  },
  {
    href: "/customer/profile/security",
    label: "Security Settings",
    icon: Shield,
  },
  {
    href: "/customer/profile/preferences",
    label: "Preferences",
    icon: Settings,
  },
]

export default function CustomerProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen hero-gradient">
      {/* Header */}
      <header className="glass-effect border-b border-border sticky top-0 z-40 elegant-shadow">
        <div className="container mx-auto container-padding py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <Link href="/customer/dashboard">
                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-secondary">
                  <ArrowLeft className="w-6 h-6" />
                </Button>
              </Link>
              <Link href="/customer/dashboard" className="flex items-center space-x-4">
                <div className="w-10 h-10 luxury-gradient rounded-2xl flex items-center justify-center elegant-shadow">
                  <Utensils className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-3xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  QuickBite
                </h1>
              </Link>
            </div>

            <div className="flex items-center space-x-6">
              <Button variant="ghost" size="icon" className="relative rounded-xl hover:bg-secondary">
                <Bell className="w-6 h-6" />
                <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 rounded-full luxury-gradient text-white text-xs flex items-center justify-center">
                  1
                </Badge>
              </Button>

              {session?.user && (
                <div className="flex items-center space-x-4">
                  <Avatar className="w-10 h-10 elegant-shadow">
                    <AvatarImage src={session.user.image || "/placeholder.svg?height=40&width=40"} />
                    <AvatarFallback className="luxury-gradient text-white font-semibold">
                      {session.user.name?.[0]?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block">
                    <p className="text-base font-serif font-semibold text-foreground">
                      {session.user.name || "Valued Customer"}
                    </p>
                    <p className="text-sm text-muted-foreground">{session.user.email}</p>
                  </div>
                </div>
              )}

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden rounded-xl hover:bg-secondary"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto container-padding py-10">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className={cn("w-80 space-y-3 md:block", sidebarOpen ? "block" : "hidden")}>
            <Card className="quickbite-card border-0 p-6">
              <nav className="space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon
                  const isActive = pathname === item.href

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center space-x-4 px-4 py-4 rounded-2xl text-base font-medium transition-all duration-300",
                        isActive
                          ? "luxury-gradient text-white elegant-shadow"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                      )}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <Icon className="w-6 h-6" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  )
}
