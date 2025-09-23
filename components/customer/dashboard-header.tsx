"use client"

import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, User, LogOut, CreditCard, Clock, Package, Utensils } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { CartSidebar } from "./cart-sidebar"
import { useEffect, useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { useSocket } from "@/components/providers"

type ActiveOrder = {
  id: string
  status: string
  restaurant: {
    name: string
  }
} | null

async function getActiveOrder(userId: string): Promise<ActiveOrder> {
  try {
    const response = await fetch(`/api/customer/active-order?userId=${userId}`)
    if (response.ok) {
      const data = await response.json()
      return data.activeOrder
    }
  } catch (error) {
    console.error("[Header] Failed to fetch active order:", error)
  }
  return null
}

export default function DashboardHeader() {
  const { data: session } = useSession()
  const [activeOrder, setActiveOrder] = useState<ActiveOrder>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { socket, isConnected } = useSocket()

  useEffect(() => {
    if (session?.user?.id) {
      setIsLoading(true)
      getActiveOrder(session.user.id).then((order) => {
        setActiveOrder(order)
        setIsLoading(false)
      })
    } else if (session !== undefined) {
      setIsLoading(false)
    }
  }, [session])

  useEffect(() => {
    if (!socket || !session?.user?.id) return

    const userRoom = `user_${session.user.id}`
    socket.emit("join-room", userRoom)

    const handleOrderUpdate = (data: { orderId: string; status: string }) => {
      if (activeOrder && activeOrder.id === data.orderId) {
        setActiveOrder((prev) => (prev ? { ...prev, status: data.status } : null))
      } else if (!activeOrder && data.status !== "DELIVERED" && data.status !== "CANCELLED") {
        // Fetch the new active order if we don't have one
        getActiveOrder(session.user.id).then(setActiveOrder)
      }
    }

    socket.on("order_notification", handleOrderUpdate)

    return () => {
      socket.off("order_notification", handleOrderUpdate)
      socket.emit("leave-room", userRoom)
    }
  }, [socket, session?.user?.id, activeOrder])

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" })
  }

  return (
    <header className="glass-effect sticky top-0 z-50 elegant-shadow">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link href="/customer/dashboard" className="flex items-center space-x-4">
              <div className="w-12 h-12 luxury-gradient rounded-2xl flex items-center justify-center elegant-shadow">
                <Utensils className="w-7 h-7 text-white" />
              </div>
              <span className="text-3xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                QuickBite
              </span>
            </Link>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search premium restaurants or gourmet dishes"
                className="pl-14 pr-6 py-4 w-full quickbite-input text-base rounded-2xl elegant-shadow"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            {isLoading ? (
              <Skeleton className="h-12 w-40 rounded-2xl" />
            ) : activeOrder ? (
              <Link href={`/customer/order/${activeOrder.id}/track`}>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-3 bg-accent/10 border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold elegant-shadow rounded-2xl px-6 py-3"
                >
                  <Package className="w-5 h-5" />
                  <span>Track Order</span>
                  <span className="text-xs bg-accent/20 px-3 py-1 rounded-full">
                    {activeOrder.status.replace("_", " ")}
                  </span>
                </Button>
              </Link>
            ) : null}

            <CartSidebar />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-12 w-12 rounded-2xl ring-2 ring-transparent hover:ring-primary/30 transition-all duration-300"
                >
                  <Avatar className="h-10 w-10 elegant-shadow">
                    <AvatarImage src={session?.user?.image || ""} alt={session?.user?.name || ""} />
                    <AvatarFallback className="luxury-gradient text-white font-semibold text-lg">
                      {session?.user?.name?.charAt(0).toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-72 quickbite-card border-0 elegant-shadow rounded-3xl"
                align="end"
                forceMount
              >
                <DropdownMenuLabel className="font-normal p-6">
                  <div className="flex flex-col space-y-2">
                    <p className="text-lg font-serif font-semibold leading-none text-foreground">
                      {session?.user?.name || "User"}
                    </p>
                    <p className="text-sm leading-none text-muted-foreground">{session?.user?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem asChild>
                  <Link
                    href="/customer/profile"
                    className="flex items-center cursor-pointer p-4 hover:bg-secondary rounded-2xl mx-3 transition-colors"
                  >
                    <User className="mr-4 h-5 w-5 text-muted-foreground" />
                    <span className="text-foreground font-medium">Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/customer/profile/orders"
                    className="flex items-center cursor-pointer p-4 hover:bg-secondary rounded-2xl mx-3 transition-colors"
                  >
                    <Clock className="mr-4 h-5 w-5 text-muted-foreground" />
                    <span className="text-foreground font-medium">Order History</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/customer/profile/payment"
                    className="flex items-center cursor-pointer p-4 hover:bg-secondary rounded-2xl mx-3 transition-colors"
                  >
                    <CreditCard className="mr-4 h-5 w-5 text-muted-foreground" />
                    <span className="text-foreground font-medium">Payment Methods</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem
                  className="text-destructive cursor-pointer p-4 hover:bg-destructive/10 rounded-2xl mx-3 mb-3 transition-colors"
                  onClick={handleSignOut}
                >
                  <LogOut className="mr-4 h-5 w-5" />
                  <span className="font-medium">Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
