"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import OTPInput from "../../components/ui/otp-input"
import { Button } from "@/components/ui/button"
import axios from "axios"

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState("")
  const [time, setTime] = useState(300) // 5 mins
  const [error, setError] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()

  const email = searchParams.get("email")

  // ⏳ Timer
  useEffect(() => {
    if (time <= 0) return

    const interval = setInterval(() => {
      setTime((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [time])

  const formatTime = () => {
    const min = Math.floor(time / 60)
    const sec = time % 60
    return `${min}:${sec.toString().padStart(2, "0")}`
  }

  // ✅ Verify OTP
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()

    if (otp.length !== 4) {
      setError("Enter 4-digit OTP")
      return
    }

    try {
      await axios.post("http://localhost:5000/api/users/verify-otp", {
        email,
        otp,
      })

      router.push(`/reset-password?email=${email}`)
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid OTP")
    }
  }

  // 🔁 Resend OTP
  const handleResend = async () => {
    try {
      await axios.post("http://localhost:5000/api/users/forgot-password", {
        email,
      })
      setTime(300)
      setOtp("")
      setError("")
    } catch {
      setError("Error resending OTP")
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleVerify} className="w-80 space-y-6 text-center">

        <h2 className="text-xl font-semibold">Enter OTP</h2>

        <OTPInput value={otp} setValue={setOtp} />

        {/* ❌ Error */}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* ⏳ Timer */}
        <p className="text-sm text-gray-500">
          Expires in {formatTime()}
        </p>

        <Button className="w-full">Verify</Button>

        {/* 🔁 Resend */}
        {time === 0 && (
          <button
            type="button"
            onClick={handleResend}
            className="text-blue-500 text-sm"
          >
            Resend OTP
          </button>
        )}
      </form>
    </div>
  )
}