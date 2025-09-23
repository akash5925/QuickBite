"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  User,
  Menu,
  ShoppingBag,
  BarChart3,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Home,
  Utensils,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { signOut, useSession } from "next-auth/react"

const navigation = [
  {
    name: "Dashboard",
    href: "/restaurant/dashboard",
    icon: Home,
  },
  {
    name: "Account & Settings",
    href: "/restaurant/dashboard/account",
    icon: User,
  },
  {
    name: "Menu Management",
    href: "/restaurant/dashboard/menu",
    icon: Menu,
  },
  {
    name: "Orders & Kitchen",
    href: "/restaurant/dashboard/orders",
    icon: ShoppingBag,
  },
  {
    name: "Analytics",
    href: "/restaurant/dashboard/analytics",
    icon: BarChart3,
  },
  {
    name: "Support",
    href: "/restaurant/dashboard/support",
    icon: HelpCircle,
  },
]

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const { data: session } = useSession()

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" })
  }

  return (
    <div
      className={`quickbite-card border-0 elegant-shadow transition-all duration-300 ${collapsed ? "w-20" : "w-80"}`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            {!collapsed && (
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 luxury-gradient rounded-2xl flex items-center justify-center elegant-shadow">
                  <Utensils className="w-6 h-6 text-white" />
                </div>
                <span className="font-serif font-bold text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  QuickBite
                </span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-xl hover:bg-secondary"
            >
              {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <Avatar className="w-12 h-12 elegant-shadow">
              <AvatarImage src={session?.user?.image || ""} />
              <AvatarFallback className="luxury-gradient text-white font-semibold text-lg">
                {session?.user?.name?.charAt(0) || session?.user?.email?.charAt(0) || "R"}
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-base font-serif font-semibold text-foreground truncate">
                  {session?.user?.name || "Restaurant Partner"}
                </p>
                <p className="text-sm text-muted-foreground truncate">{session?.user?.email}</p>
                <Badge className="mt-2 text-xs bg-accent/10 text-accent border-accent/20">Premium Partner</Badge>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href || (item.href !== "/restaurant/dashboard" && pathname.startsWith(item.href))
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-4 py-4 text-base font-medium rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "luxury-gradient text-white elegant-shadow"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <item.icon className={`w-6 h-6 ${collapsed ? "mx-auto" : "mr-4"}`} />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Sign Out */}
        <div className="p-6 border-t border-border">
          <Button
            variant="ghost"
            onClick={handleSignOut}
            className={`w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 rounded-2xl py-4 ${
              collapsed ? "px-2" : ""
            }`}
          >
            <LogOut className={`w-6 h-6 ${collapsed ? "mx-auto" : "mr-4"}`} />
            {!collapsed && <span className="font-medium">Sign Out</span>}
          </Button>
        </div>
      </div>
    </div>
  )
}
