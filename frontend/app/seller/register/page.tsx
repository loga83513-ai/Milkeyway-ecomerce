"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function SellerRegister() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [company_name, setCompanyName] = useState("")
  const [phone, setPhone] = useState("")
  const [shopName, setShopName] = useState("")

  const router = useRouter()

  const handleRegister = async (e: any) => {
    e.preventDefault()

    if (!name || !email || !password || !company_name || !phone || !shopName) {
      toast.error("Fill all fields ❌")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/sellers/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          password,
          company_name,
          phone,
          shopName
        })
      })

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.message || "Register failed ❌")
        return
      }

      toast.success("Registered successfully ✅")
      router.push("/seller/login")

    } catch (err) {
      console.error(err)
      toast.error("Server error ❌")
    }
  }

  return (
    <form onSubmit={handleRegister} className="p-10 space-y-4">
      <h2>Seller Register</h2>

      <Input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
      <Input placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
      <Input placeholder="Company Name" onChange={(e)=>setCompanyName(e.target.value)} />
      <Input placeholder="Phone" onChange={(e)=>setPhone(e.target.value)} />
      <Input placeholder="Shop Name" onChange={(e)=>setShopName(e.target.value)} />
      <Input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />

      <Button>Register</Button>
    </form>
  )
}