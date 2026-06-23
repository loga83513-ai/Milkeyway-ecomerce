"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { Button } from "@/components/ui/button"
import { FloatingOutlineInput } from "@/components/ui/floating-outline-input"
import { toast } from "sonner"

export default function SellerLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      toast.error("Enter all fields ❌")
      return
    }

    setIsLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/sellers/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message)
      }

      toast.success("Login successful ✅")

      localStorage.setItem("seller", JSON.stringify(data.seller))

      router.push("/seller/dashboard")

    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30 overflow-x-hidden">

      {/* ✅ FIXED NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white">
        <Navbar />
      </div>

      {/* ✅ CONTENT */}
      <main className="flex-1 flex items-center justify-center pt-24 pb-12 px-4">
        <div className="w-full max-w-md">

          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">

            {/* HEADER */}
            <div className="text-center mb-6">
              <img
                src="/logo.png"
                alt="Logo"
                className="mx-auto h-12 object-contain"
              />
              <p className="text-muted-foreground mt-2">
                Seller Login
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-5">

              <FloatingOutlineInput
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <FloatingOutlineInput
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button className="w-full">
                {isLoading ? "Loading..." : "Login"}
              </Button>
            </form>

            {/* REGISTER */}
            <p className="text-center mt-6 text-sm">
              New seller?{" "}
              <Link href="/seller/register" className="text-purple-600">
                Register
              </Link>
            </p>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}