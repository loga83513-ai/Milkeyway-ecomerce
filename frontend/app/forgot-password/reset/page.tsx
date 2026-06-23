"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Eye, EyeOff } from "lucide-react"

export default function ResetPasswordPage() {
  const router = useRouter()

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  // 🔥 RESET PASSWORD FUNCTION

  const [email, setEmail] = useState("")
  const handleReset = async (e: any) => {
    e.preventDefault()

    // ✅ VALIDATION
    if (!password || !confirmPassword) {
      return toast.error("All fields required")
    }

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match")
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          password,
          email
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error)
      }

      toast.success("Password Reset Successful ✅")

      // 👉 LOGIN PAGE ku redirect
      router.push("/login")

    } catch (err: any) {
      toast.error(err.message)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4">

        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

          <h2 className="text-xl font-bold text-center mb-6">
            Reset Password
          </h2>

          <form onSubmit={handleReset} className="space-y-4">
            {/* 🔥 EMAIL FIELD */}
  <Input
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

            {/* NEW PASSWORD */}
            <div className="relative">
              <Input
                type={showPass ? "text" : "password"}
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <span
                className="absolute right-3 top-3 cursor-pointer"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="relative">
              <Input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <span
                className="absolute right-3 top-3 cursor-pointer"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
            </div>

            <Button className="w-full">
              Reset Password
            </Button>

          </form>

        </div>

      </main>

      <Footer />

    </div>
  )
}