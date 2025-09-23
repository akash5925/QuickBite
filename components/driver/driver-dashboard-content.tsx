"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, DollarSign, Navigation, ExternalLink, Star, Utensils } from "lucide-react"
import dynamic from "next/dynamic"
import { useSocket } from "@/components/providers"
import { acceptOrder, toggleDriverAvailability, completeDelivery, updateDriverLocation } from "@/app/driver/actions"
import { toast } from "sonner"

const DriverMap = dynamic(() => import("@/components/tracking/driver-map"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-muted animate-pulse rounded-2xl" />,
})

const DriverDeliveryMap = dynamic(() => import("@/components/tracking/driver-delivery-map"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-muted animate-pulse rounded-2xl" />,
})

interface DriverProfile {
  id: string
  userId: string
  isAvailable: boolean
  user: {
    name: string | null
    email: string
  }
}

interface DashboardStats {
  todaysEarnings: string
  completedDeliveries: number
  averageRating: string
  activeHours: string
}

interface Order {
  id: string
  status: string
  total: number
  deliveryAddress: string
  deliveryLat: number | null
  deliveryLng: number | null
  restaurant: {
    id: string
    name: string
    address: string
    mapLatitude: number | null
    mapLongitude: number | null
  }
}

interface DriverDashboardContentProps {
  initialDriver: DriverProfile
  initialStats: DashboardStats | null
  initialOrders: Order[]
}

export function DriverDashboardContent({ initialDriver, initialStats, initialOrders }: DriverDashboardContentProps) {
  const [driver, setDriver] = useState(initialDriver)
  const [stats, setStats] = useState(initialStats)
  const [availableOrders, setAvailableOrders] = useState<Order[]>(initialOrders)
  const [activeOrder, setActiveOrder] = useState<Order | null>(null)
  const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [isLocationEnabled, setIsLocationEnabled] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showNavigation, setShowNavigation] = useState(false)
  const { socket, isConnected } = useSocket()

  // Get driver's current location for Australian operations
  useEffect(() => {
    if (driver.isAvailable && navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }

          // Validate location is in Australia
          const lat = newLocation.lat
          const lng = newLocation.lng

          if (lat >= -44 && lat <= -9 && lng >= 112 && lng <= 154) {
            setDriverLocation(newLocation)
            setIsLocationEnabled(true)
            updateDriverLocation(lat, lng)
          } else {
            console.warn("Driver location is outside Australia bounds")
            setIsLocationEnabled(false)
          }
        },
        (error) => {
          console.error("Geolocation error:", error)
          setIsLocationEnabled(false)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 30000,
        },
      )

      return () => navigator.geolocation.clearWatch(watchId)
    }
  }, [driver.isAvailable])

  useEffect(() => {
    if (!socket || !isConnected) return

    console.log("[v0] Driver dashboard connecting to socket events")

    // Join driver-specific rooms
    socket.emit("join-room", "drivers_available")
    socket.emit("join-room", "drivers_all")
    socket.emit("join-room", `driver_${driver.id}`)

    const handleNewOrderForDriver = (order: Order) => {
      console.log("[v0] New order available for driver:", order)
      if (driver.isAvailable && !activeOrder) {
        setAvailableOrders((prev) => {
          // Avoid duplicates
          const exists = prev.some((existingOrder) => existingOrder.id === order.id)
          if (exists) return prev

          toast.success("New Order Available!", {
            description: `${order.restaurant.name} - $${order.total.toFixed(2)}`,
          })
          return [order, ...prev]
        })
      }
    }

    const handleOrderAcceptedByOther = (data: { orderId: string; driverName?: string }) => {
      console.log("[v0] Order accepted by another driver:", data)
      setAvailableOrders((prev) => prev.filter((order) => order.id !== data.orderId))

      if (data.driverName) {
        toast.info(`Order accepted by ${data.driverName}`)
      } else {
        toast.info("Order was accepted by another driver")
      }
    }

    const handleOrderStatusUpdate = (data: { orderId: string; status: string }) => {
      console.log("[v0] Order status update for driver:", data)

      // If this is an order becoming ready for pickup, add it to available orders
      if (data.status === "READY_FOR_PICKUP" && driver.isAvailable && !activeOrder) {
        // The order details will come via new_order_for_driver event
        toast.success("New Order Ready!", {
          description: "A new order is ready for pickup",
        })
      }
    }

    const handleDriverAssignment = (data: { orderId: string; driverId: string }) => {
      console.log("[v0] Driver assignment:", data)
      if (data.driverId === driver.id) {
        // This driver was assigned to an order
        const assignedOrder = availableOrders.find((order) => order.id === data.orderId)
        if (assignedOrder) {
          setActiveOrder(assignedOrder)
          setAvailableOrders((prev) => prev.filter((order) => order.id !== data.orderId))
          setShowNavigation(true)
          toast.success("Order Assigned!", {
            description: "You've been assigned a delivery",
          })
        }
      }
    }

    // Socket event listeners
    socket.on("new_order_for_driver", handleNewOrderForDriver)
    socket.on("order_accepted_by_other", handleOrderAcceptedByOther)
    socket.on("order_status_update", handleOrderStatusUpdate)
    socket.on("driver_assigned", handleDriverAssignment)

    // Legacy event handlers for backward compatibility
    socket.on("new-order", handleNewOrderForDriver)
    socket.on("order-accepted", (orderId: string) => {
      handleOrderAcceptedByOther({ orderId })
    })

    return () => {
      socket.off("new_order_for_driver", handleNewOrderForDriver)
      socket.off("order_accepted_by_other", handleOrderAcceptedByOther)
      socket.off("order_status_update", handleOrderStatusUpdate)
      socket.off("driver_assigned", handleDriverAssignment)
      socket.off("new-order", handleNewOrderForDriver)
      socket.off("order-accepted")

      socket.emit("leave-room", "drivers_available")
      socket.emit("leave-room", "drivers_all")
      socket.emit("leave-room", `driver_${driver.id}`)
    }
  }, [socket, isConnected, driver.isAvailable, driver.id, activeOrder])

  const handleToggleAvailability = async () => {
    setIsLoading(true)
    try {
      const newAvailability = await toggleDriverAvailability()
      setDriver((prev) => ({ ...prev, isAvailable: newAvailability }))

      if (!newAvailability) {
        setDriverLocation(null)
        setIsLocationEnabled(false)
        setActiveOrder(null)
        setShowNavigation(false)
        setAvailableOrders([]) // Clear available orders when going offline
        toast.info("You're now offline")
      } else {
        toast.success("You're now online and ready for orders!")
      }
    } catch (error) {
      console.error("Failed to toggle availability:", error)
      toast.error("Failed to update availability")
    } finally {
      setIsLoading(false)
    }
  }

  const handleAcceptOrder = async (orderId: string) => {
    setIsLoading(true)
    try {
      const acceptedOrderData = await acceptOrder(orderId)
      const acceptedOrder = availableOrders.find((order) => order.id === orderId)
      if (acceptedOrder && acceptedOrderData) {
        // Update the order with delivery coordinates from the accepted order data
        const orderWithCoords = {
          ...acceptedOrder,
          deliveryLat: acceptedOrderData.deliveryLat,
          deliveryLng: acceptedOrderData.deliveryLng,
        }
        setActiveOrder(orderWithCoords)
        setAvailableOrders((prev) => prev.filter((order) => order.id !== orderId))
        setShowNavigation(true) // Show navigation interface when order is accepted

        toast.success("Order Accepted!", {
          description: `Pickup from ${acceptedOrder.restaurant.name}`,
        })
      }
    } catch (error) {
      console.error("Failed to accept order:", error)
      toast.error("Failed to accept order")
    } finally {
      setIsLoading(false)
    }
  }

  const handleCompleteDelivery = async () => {
    if (!activeOrder) return

    setIsLoading(true)
    try {
      await completeDelivery(activeOrder.id)
      setActiveOrder(null)
      setShowNavigation(false)
      // Update stats without page refresh
      if (stats) {
        setStats({
          ...stats,
          completedDeliveries: stats.completedDeliveries + 1,
          todaysEarnings: (Number.parseFloat(stats.todaysEarnings) + 5).toFixed(2), // Add $5 delivery fee
        })
      }

      toast.success("Delivery Completed!", {
        description: "Great job! Ready for your next order.",
      })
    } catch (error) {
      console.error("Failed to complete delivery:", error)
      toast.error("Failed to complete delivery")
    } finally {
      setIsLoading(false)
    }
  }

  const openGoogleMapsNavigation = (deliveryAddress: string, lat?: number, lng?: number) => {
    let url = `https://www.google.com/maps/dir/?api=1&destination=`

    if (lat && lng) {
      url += `${lat},${lng}`
    } else {
      url += encodeURIComponent(deliveryAddress)
    }

    // Add Australian region parameter for better local results
    url += `&region=AU`

    window.open(url, "_blank")
  }

  const toggleNavigationView = () => {
    setShowNavigation(!showNavigation)
  }

  if (!driver) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-3xl font-serif font-bold text-muted-foreground mb-4">Driver Profile Not Found</h2>
          <p className="text-muted-foreground text-lg">Please contact support to set up your driver profile.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen hero-gradient">
      <div className="glass-effect border-b border-border elegant-shadow">
        <div className="container-padding py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 luxury-gradient rounded-3xl flex items-center justify-center elegant-shadow">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  QuickBite Driver
                </h1>
                <p className="text-muted-foreground text-xl mt-2">Welcome back, {driver.user.name || "Driver"}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Badge
                variant={driver.isAvailable ? "default" : "secondary"}
                className={`px-6 py-2 text-base font-medium rounded-2xl ${
                  driver.isAvailable ? "luxury-gradient text-white" : "bg-muted text-muted-foreground"
                }`}
              >
                {driver.isAvailable ? "Online" : "Offline"}
              </Badge>
              {activeOrder && (
                <Button
                  onClick={toggleNavigationView}
                  variant={showNavigation ? "secondary" : "default"}
                  className="quickbite-button"
                >
                  <Navigation className="h-5 w-5 mr-2" />
                  {showNavigation ? "Hide Navigation" : "Show Navigation"}
                </Button>
              )}
              <Button
                onClick={handleToggleAvailability}
                variant={driver.isAvailable ? "destructive" : "default"}
                disabled={isLoading}
                className="quickbite-button"
              >
                {isLoading ? "..." : driver.isAvailable ? "Go Offline" : "Go Online"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto container-padding section-spacing">
        {/* Navigation Map for Active Delivery */}
        {showNavigation && activeOrder && driverLocation && (
          <Card className="quickbite-card border-0 mb-8">
            <CardHeader className="pb-6">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-foreground text-2xl font-serif">
                  <Navigation className="h-6 w-6 text-accent" />
                  Navigation to Delivery
                  <Badge className="luxury-gradient text-white ml-4 px-4 py-1 rounded-2xl">ACTIVE DELIVERY</Badge>
                </CardTitle>
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      openGoogleMapsNavigation(
                        activeOrder.deliveryAddress,
                        activeOrder.deliveryLat || undefined,
                        activeOrder.deliveryLng || undefined,
                      )
                    }
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground quickbite-button"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open in Google Maps
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleCompleteDelivery}
                    disabled={isLoading}
                    className="luxury-gradient hover:opacity-90 text-white quickbite-button"
                  >
                    Complete Delivery
                  </Button>
                </div>
              </div>
              <div className="text-base text-muted-foreground space-y-2 mt-4">
                <p>
                  <strong className="text-foreground">Restaurant:</strong> {activeOrder.restaurant.name}
                </p>
                <p>
                  <strong className="text-foreground">Delivery to:</strong> {activeOrder.deliveryAddress}
                </p>
                <p>
                  <strong className="text-foreground">Order Value:</strong> ${activeOrder.total.toFixed(2)}
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[500px] rounded-3xl overflow-hidden elegant-shadow">
                <DriverDeliveryMap
                  driverLocation={driverLocation}
                  restaurantLocation={{
                    lat: activeOrder.restaurant.mapLatitude || 0,
                    lng: activeOrder.restaurant.mapLongitude || 0,
                  }}
                  customerAddress={activeOrder.deliveryAddress}
                  orderStatus="OUT_FOR_DELIVERY"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Australian GPS Map - Overview */}
        {!showNavigation && (
          <Card className="quickbite-card border-0 mb-8">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center gap-3 text-foreground text-2xl font-serif">
                <Navigation className="h-6 w-6 text-primary" />
                Australian Delivery Map
                {isLocationEnabled && (
                  <Badge className="bg-accent/10 text-accent border-accent/20 ml-auto px-4 py-1 rounded-2xl">
                    GPS Active
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] rounded-3xl overflow-hidden elegant-shadow">
                <DriverMap
                  driverLocation={driverLocation}
                  restaurantLocation={{
                    lat: activeOrder?.restaurant.mapLatitude || -33.8688,
                    lng: activeOrder?.restaurant.mapLongitude || 151.2093,
                  }}
                  customerLocation={{
                    lat: activeOrder?.deliveryLat || -33.8688,
                    lng: activeOrder?.deliveryLng || 151.2093,
                  }}
                />
              </div>
              {!isLocationEnabled && driver.isAvailable && (
                <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-2xl">
                  <p className="text-accent text-base">
                    Please enable location services to see your position on the Australian delivery map
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Available Orders */}
          <Card className="quickbite-card border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-foreground text-2xl font-serif">
                <Clock className="h-6 w-6 text-accent" />
                Available Orders
                {driver.isAvailable && isConnected && (
                  <Badge className="bg-accent/10 text-accent border-accent/20 ml-auto px-3 py-1 rounded-2xl text-sm">
                    LIVE
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!driver.isAvailable ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Clock className="h-16 w-16 mx-auto mb-6 opacity-50" />
                  <p className="text-xl font-serif">Go online to see available orders</p>
                </div>
              ) : availableOrders.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Clock className="h-16 w-16 mx-auto mb-6 opacity-50" />
                  <p className="text-xl font-serif">No orders available</p>
                  <p className="text-base mt-3">New orders will appear here automatically</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {availableOrders.slice(0, 3).map((order) => (
                    <div
                      key={order.id}
                      className="p-6 border border-border rounded-2xl hover:border-primary/30 transition-all duration-300 bg-secondary/30"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-serif font-semibold text-xl text-foreground">{order.restaurant.name}</h4>
                          <p className="text-muted-foreground text-base flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4" />
                            {order.restaurant.address}
                          </p>
                        </div>
                        <Badge className="bg-accent/10 text-accent border-accent/20 px-4 py-2 text-base font-semibold">
                          ${order.total.toFixed(2)}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-foreground text-base">Deliver to: {order.deliveryAddress}</p>
                        <Button
                          size="sm"
                          onClick={() => handleAcceptOrder(order.id)}
                          disabled={isLoading}
                          className="luxury-gradient hover:opacity-90 text-white quickbite-button"
                        >
                          Accept Order
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stats */}
          <div className="space-y-8">
            {/* Active Delivery */}
            {activeOrder && (
              <Card className="quickbite-card border-0 bg-accent/5">
                <CardHeader>
                  <CardTitle className="text-accent text-2xl font-serif">Active Delivery</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-serif font-semibold text-xl text-foreground">
                        {activeOrder.restaurant.name}
                      </h4>
                      <p className="text-accent text-base mt-1">Deliver to: {activeOrder.deliveryAddress}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-accent/10 text-accent border-accent/20 px-4 py-2 text-base font-semibold">
                        ${activeOrder.total.toFixed(2)}
                      </Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={toggleNavigationView}
                        className="border-primary text-primary hover:bg-primary hover:text-primary-foreground quickbite-button bg-transparent"
                      >
                        <Navigation className="h-4 w-4 mr-2" />
                        {showNavigation ? "Hide Nav" : "Navigate"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Performance Stats */}
            {stats && (
              <div className="grid grid-cols-2 gap-4">
                <Card className="quickbite-card border-0">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-foreground font-serif">
                      <DollarSign className="h-5 w-5 text-accent" />
                      Today's Earnings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-3xl font-bold text-accent">${stats.todaysEarnings}</p>
                  </CardContent>
                </Card>

                <Card className="quickbite-card border-0">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-foreground font-serif">
                      <MapPin className="h-5 w-5 text-primary" />
                      Completed
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-3xl font-bold text-primary">{stats.completedDeliveries}</p>
                  </CardContent>
                </Card>

                <Card className="quickbite-card border-0">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-foreground font-serif">
                      <Star className="h-5 w-5 text-yellow-600" />
                      Rating
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-3xl font-bold text-yellow-600">{stats.averageRating}</p>
                  </CardContent>
                </Card>

                <Card className="quickbite-card border-0">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2 text-foreground font-serif">
                      <Clock className="h-5 w-5 text-purple-600" />
                      Active Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-3xl font-bold text-purple-600">{stats.activeHours}</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
