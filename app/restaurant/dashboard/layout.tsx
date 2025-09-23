import type React from "react"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { DashboardSidebar } from "@/components/restaurant/dashboard-sidebar"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user || session.user.role !== "RESTAURANT") {
    redirect("/auth/restaurant/signin")
  }

  return (
    <div className="flex h-screen hero-gradient">
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto bg-background/50 backdrop-blur-sm">{children}</main>
    </div>
  )
}
