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
  const [companyName, setCompanyName] = useState("")
  const [phone, setPhone] = useState("")
  const [shopName, setShopName] = useState("")

  const router = useRouter()

  const handleRegister = async (e: any) => {
    e.preventDefault()

    if (!name || !email || !password || !companyName || !phone || !shopName) {
      toast.error("Fill all fields ❌")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/sellers/register", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
          name,
          email,
          password,
          company_name: companyName,
          phone,
          shopName
        })
      })

      const data = await res.json()

      toast.success(data.message || "Registered ✅")
      router.push("/seller/login")

    } catch {
      toast.error("Error ❌")
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleRegister} className="space-y-4 w-80">

        <h2 className="text-xl font-bold text-center">Seller Register</h2>

        <Input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
        <Input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <Input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />

        <Input placeholder="Company Name" value={companyName} onChange={(e)=>setCompanyName(e.target.value)} />
        <Input placeholder="Phone Number" value={phone} onChange={(e)=>setPhone(e.target.value)} />
        <Input placeholder="Shop Name" value={shopName} onChange={(e)=>setShopName(e.target.value)} />

        <Button className="w-full">Register</Button>

      </form>
    </div>
  )
}