"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function VerifyOTPPage() {
  const router = useRouter()

  const [otp, setOtp] = useState(["", "", "", ""])
  const [timeLeft, setTimeLeft] = useState(300) // 5 mins
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  // ⏱ TIMER
  useEffect(() => {
    if (timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  // ⏱ FORMAT TIME
  const formatTime = () => {
    const min = Math.floor(timeLeft / 60)
    const sec = timeLeft % 60
    return `${min}:${sec < 10 ? "0" : ""}${sec}`
  }

  // 🔢 HANDLE INPUT
  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // move forward
    if (value && index < 3) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  // ⬅ BACKSPACE
  const handleKeyDown = (e: any, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  // ✅ VERIFY OTP
  const verifyOtp = async () => {
    const finalOtp = otp.join("")

    if (finalOtp.length !== 4) {
      return toast.error("Enter valid OTP")
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ otp: finalOtp })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error)
      }

      toast.success("OTP Verified ✅")

      // 👉 go to reset password
      router.push("/forgot-password/reset")

    } catch (err: any) {
      toast.error(err.message)
    }
  }

  // 🔁 RESEND OTP
  const resendOtp = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/resend-otp", {
        method: "POST"
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error)
      }

      toast.success("OTP Sent Again 📩")
      setTimeLeft(300)

    } catch (err: any) {
      toast.error(err.message)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4">

        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">

          <h2 className="text-xl font-bold mb-2">
            Verify OTP
          </h2>

          <p className="text-sm text-gray-500 mb-6">
            Enter the 4-digit OTP sent to your email
          </p>

          {/* OTP BOXES */}
          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, index) => (
  <input
    key={index}
    type="text"
    maxLength={1}
    value={digit}
    ref={(el) => {
      inputsRef.current[index] = el
    }}
    onChange={(e) => handleChange(e.target.value, index)}
    onKeyDown={(e) => handleKeyDown(e, index)}
    className="w-12 h-12 text-center text-lg border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
))}
          </div>

          {/* TIMER */}
          <p className="text-sm mb-4 text-gray-600">
            Expires in: <span className="font-semibold">{formatTime()}</span>
          </p>

          {/* VERIFY BUTTON */}
          <Button className="w-full mb-4" onClick={verifyOtp}>
            Verify OTP
          </Button>

          {/* RESEND */}
          {timeLeft === 0 && (
            <button
              onClick={resendOtp}
              className="text-blue-600 text-sm"
            >
              Resend OTP
            </button>
          )}

        </div>

      </main>

      <Footer />

    </div>
  )
}