"use client"

import { Suspense } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { signOut } from "next-auth/react"
import { LogOut, Plus, TrendingUp, ShoppingBag, Users, DollarSign, Utensils } from "lucide-react"
import Link from "next/link"

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="quickbite-card border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16 mb-2" />
              <Skeleton className="h-3 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function RestaurantDashboard() {
  const handleSignOut = () => {
    signOut({ callbackUrl: "/" })
  }

  return (
    <div className="min-h-screen">
      <div className="glass-effect border-b border-border elegant-shadow">
        <div className="container-padding py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 luxury-gradient rounded-3xl flex items-center justify-center elegant-shadow">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Restaurant Dashboard
                </h1>
                <p className="text-muted-foreground text-xl mt-2">
                  Welcome back! Here's what's happening with your restaurant.
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/restaurant/dashboard/menu/new">
                <Button className="quickbite-button luxury-gradient text-white">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Menu Item
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={handleSignOut}
                className="quickbite-button border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto container-padding section-spacing">
        <Suspense fallback={<DashboardSkeleton />}>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="quickbite-card border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-serif font-medium text-foreground">Total Revenue</CardTitle>
                <DollarSign className="h-5 w-5 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-accent">$2,350</div>
                <p className="text-sm text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>

            <Card className="quickbite-card border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-serif font-medium text-foreground">Orders Today</CardTitle>
                <ShoppingBag className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">23</div>
                <p className="text-sm text-muted-foreground">+5 from yesterday</p>
              </CardContent>
            </Card>

            <Card className="quickbite-card border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-serif font-medium text-foreground">Active Customers</CardTitle>
                <Users className="h-5 w-5 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-600">156</div>
                <p className="text-sm text-muted-foreground">+8% this week</p>
              </CardContent>
            </Card>

            <Card className="quickbite-card border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-serif font-medium text-foreground">Average Rating</CardTitle>
                <TrendingUp className="h-5 w-5 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-600">4.8</div>
                <p className="text-sm text-muted-foreground">+0.2 from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="quickbite-card border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-serif text-foreground">Quick Actions</CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  Manage your restaurant efficiently
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link href="/restaurant/dashboard/menu/new">
                  <Button className="w-full justify-start quickbite-button luxury-gradient text-white text-base py-6">
                    <Plus className="mr-3 h-5 w-5" />
                    Add New Menu Item
                  </Button>
                </Link>
                <Link href="/restaurant/dashboard/menu">
                  <Button
                    variant="outline"
                    className="w-full justify-start quickbite-button border-primary text-primary hover:bg-primary hover:text-primary-foreground text-base py-6 bg-transparent"
                  >
                    View Menu Management
                  </Button>
                </Link>
                <Link href="/restaurant/dashboard/orders">
                  <Button
                    variant="outline"
                    className="w-full justify-start quickbite-button border-accent text-accent hover:bg-accent hover:text-accent-foreground text-base py-6 bg-transparent"
                  >
                    View Orders
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="quickbite-card border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-serif text-foreground">Restaurant Status</CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  Current operational status
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-base font-serif font-medium text-foreground">Status</span>
                  <Badge className="bg-accent/10 text-accent border-accent/20 px-4 py-2 text-base font-semibold">
                    Open
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base font-serif font-medium text-foreground">Orders</span>
                  <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-base font-semibold">
                    Accepting
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-base font-serif font-medium text-foreground">Delivery</span>
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200 px-4 py-2 text-base font-semibold">
                    Available
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </Suspense>
      </div>
    </div>
  )
}
