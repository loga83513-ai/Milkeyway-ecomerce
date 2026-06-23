"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const router = useRouter()

  const handleSendOtp = async (e: any) => {
    e.preventDefault()

    try {
      const res = await fetch("http://localhost:5000/api/users/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error)

      toast.success("OTP sent to your email 📩")

      // 👉 Next page ku poganum (OTP verify)
      router.push(`/verify-otp?email=${email}`)

    } catch (err: any) {
      toast.error(err.message)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

          <h2 className="text-2xl font-bold text-center mb-2">
            Forgot Password
          </h2>

          <p className="text-sm text-gray-500 text-center mb-6">
            Enter your registered email to receive OTP
          </p>

          <form onSubmit={handleSendOtp} className="space-y-4">

            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Button className="w-full">
              Send OTP
            </Button>

          </form>

          <p className="text-sm text-center mt-4">
            Back to{" "}
            <span
              onClick={() => router.push("/login")}
              className="text-blue-600 cursor-pointer"
            >
              Login
            </span>
          </p>

        </div>
      </main>

      <Footer />

    </div>
  )
}