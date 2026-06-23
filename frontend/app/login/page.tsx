"use client"

import { useState } from "react"
import { FloatingOutlineInput } from "../../components/ui/floating-outline-input"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { useAuth } from "@/contexts/auth-context"

// 🔥 ADD ICONS
import {
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaCopy
} from "react-icons/fa"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [refLink, setRefLink] = useState("")   // 🔥 ADD
  const router = useRouter()
  const { loginUser } = useAuth()

  const handleLogin = async (e: any) => {
    e.preventDefault()

    try {
      
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error)
      }
       localStorage.setItem("ref_id", data.user.ref_id);
       localStorage.setItem("user", JSON.stringify(data.user));
       localStorage.setItem("userId", data.user.id);

       console.log("✅ SAVED REF_ID:", data.user.ref_id);

      loginUser(data.user)
      // 🔥 ADD THIS LINE

      // 🔥 CREATE REFERRAL LINK HERE
      const link = `${window.location.origin}/register?ref_id=${data.user.ref_id}`
      setRefLink(link)

      toast.success("Login Success ✅")
      router.push("/user/dashboard"); // 🔥 ADD THIS
    } catch (err: any) {
      toast.error(err.message)
    }
  }

  // 🔥 COPY FUNCTION
  const copyLink = () => {
    navigator.clipboard.writeText(refLink)
    toast.success("Link Copied ✅")
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-xl shadow-lg p-8">

            {/* Header */}
            <div className="text-center mb-8">
              <img
  src="/logo.png"
  alt="MilkyWay Logo"
  className="mx-auto h-12 object-contain"
/>
              <p className="text-muted-foreground mt-2">
                Login to your account
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-6">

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
  <div className="flex justify-end -mt-4">
  <span
    onClick={() => router.push("/forgot-password")}
    className="text-sm text-blue-600 cursor-pointer hover:underline"
  >
    Forgot Password?
  </span>
</div>

              <Button className="w-full">
                Login
              </Button>
            </form>

            {/* 🔥 REFERRAL SECTION START */}
            {refLink && (
              <div className="mt-6 p-4 border rounded-lg">

                <p className="text-sm font-semibold mb-2">
                  Your Referral Link:
                </p>

                <div className="flex gap-2">
                  <input
                    value={refLink}
                    readOnly
                    className="flex-1 border p-2 rounded text-sm"
                  />

                  <button
                    onClick={copyLink}
                    className="bg-gray-200 px-3 rounded"
                  >
                    <FaCopy />
                  </button>
                </div>

                {/* 🔥 SOCIAL SHARE */}
                <div className="flex justify-around mt-4 text-xl">

                  <a
                    href={`https://wa.me/?text=${refLink}`}
                    target="_blank"
                  >
                    <FaWhatsapp className="text-green-500" />
                  </a>

                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${refLink}`}
                    target="_blank"
                  >
                    <FaFacebook className="text-blue-600" />
                  </a>

                  <a
                    href={`https://twitter.com/intent/tweet?url=${refLink}`}
                    target="_blank"
                  >
                    <FaTwitter className="text-blue-400" />
                  </a>

                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${refLink}`}
                    target="_blank"
                  >
                    <FaLinkedin className="text-blue-700" />
                  </a>

                  <a
                    href={`https://www.instagram.com/`}
                    target="_blank"
                  >
                    <FaInstagram className="text-pink-500" />
                  </a>

                </div>
              </div>
            )}
            {/* 🔥 REFERRAL SECTION END */}

            <p className="text-sm text-center mt-6">
              New user?{" "}
              <span
                className="text-blue-600 cursor-pointer"
                onClick={() => router.push("/register")}
              >
                Create an account
              </span>
            </p>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}