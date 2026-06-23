"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { SellerSidebar } from "@/components/seller/seller-sidebar"

export default function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { seller } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!seller) {
      router.push("/seller/login")
    }
  }, [seller, router])

  if (!seller) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-[#9f2089] border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <SellerSidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  )
}
