"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function PrefixPage() {
  const [prefix, setPrefix] = useState("")

  // 🔥 LOAD CURRENT PREFIX INTO INPUT
useEffect(() => {
  const fetchPrefix = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/prefix")
      const data = await res.json()

      setPrefix(data.prefix || "") // 🔥 from ref_prefix

    } catch {
      toast.error("Failed to load prefix ❌")
    }
  }

  fetchPrefix()
}, [])

  const handleSetPrefix = async () => {
    if (!prefix) {
      toast.error("Enter prefix")
      return
    }

    if (prefix.length > 5) {
      toast.error("Max 5 characters only")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/api/admin/set-prefix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefix }),
      })

      if (res.ok) {
        toast.success("Prefix Updated Successfully ✅")
      } else {
        toast.error("Failed to update ❌")
      }

    } catch {
      toast.error("Server Error ❌")
    }
  }

  return (
    <div className="p-6 space-y-4">

      <h1 className="text-2xl font-bold text-[#9f2089] mb-6">
        Company Prefix Settings
      </h1>

      {/* 🔥 ONLY INPUT FIELD (CURRENT + EDIT SAME TIME) */}
      <div className="flex gap-3">

        <input
          type="text"
          maxLength={5}
          placeholder="Enter prefix"
          className="border p-2 rounded w-60 uppercase"
          value={prefix}
          onChange={(e) =>
            setPrefix(e.target.value.toUpperCase())
          }
        />

        <Button onClick={handleSetPrefix}
        className="bg-[#9f2089] hover:bg-[#7d1a6b] text-white px-4 py-2 rounded-md font-medium transition">
          
          Set Prefix
        </Button>

      </div>

    </div>
  )
}