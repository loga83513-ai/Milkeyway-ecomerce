"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Search, Store, CheckCircle, XCircle, Ban, Clock } from "lucide-react"

interface Seller {
  id: number
  name: string
  email: string
  company_name: string
  phone: string
  shop_name: string
  products: number
  revenue: number
  status: "pending" | "approved" | "blocked"
  created_at: string
}

export default function AdminSellersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "blocked">("all")
  const [sellers, setSellers] = useState<Seller[]>([])

  // ✅ FETCH SELLERS FROM DB
  useEffect(() => {
    fetchSellers()
  }, [])

  const fetchSellers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/sellers")
      const data = await res.json()
      setSellers(data)
    } catch (err) {
      console.error(err)
      toast.error("Failed to load sellers ❌")
    }
  }

  // ✅ UPDATE STATUS (APPROVE / BLOCK)
  const updateSellerStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/sellers/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      })

      const data = await res.json()
      console.log(data)

      toast.success("Status Updated ✅")

      // 🔥 Refresh data
      fetchSellers()

    } catch (err) {
      console.error(err)
      toast.error("Update failed ❌")
    }
  }

  // 🔍 FILTER
  const filteredSellers = sellers.filter(seller => {
    const matchesSearch =
      seller.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seller.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seller.shop_name?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter = filter === "all" || seller.status === filter

    return matchesSearch && matchesFilter
  })

  const pendingCount = sellers.filter(s => s.status === "pending").length
  const approvedCount = sellers.filter(s => s.status === "approved").length
  const blockedCount = sellers.filter(s => s.status === "blocked").length

  return (
    <div className="space-y-6 p-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Seller Management</h1>
        <p className="text-muted-foreground">Approve or manage sellers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card onClick={() => setFilter("all")} className="cursor-pointer">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{sellers.length}</p>
            <p>Total Sellers</p>
          </CardContent>
        </Card>

        <Card onClick={() => setFilter("pending")} className="cursor-pointer">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{pendingCount}</p>
            <p>Pending</p>
          </CardContent>
        </Card>

        <Card onClick={() => setFilter("approved")} className="cursor-pointer">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{approvedCount}</p>
            <p>Approved</p>
          </CardContent>
        </Card>

        <Card onClick={() => setFilter("blocked")} className="cursor-pointer">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{blockedCount}</p>
            <p>Blocked</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Input
        placeholder="Search seller..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border mt-4">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2">Name</th>
              <th>Email</th>
              <th>Shop</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredSellers.map((seller) => (
              <tr key={seller.id} className="text-center border-b">
                <td className="p-2">{seller.name}</td>
                <td>{seller.email}</td>
                <td>{seller.shop_name}</td>
                <td>{seller.phone}</td>

                <td>
                  <span className="px-2 py-1 bg-gray-200 rounded">
                    {seller.status}
                  </span>
                </td>

                <td className="space-x-2">

                  {seller.status === "pending" && (
                    <>
                      <Button
                        onClick={() => updateSellerStatus(seller.id, "approved")}
                        className="bg-green-500"
                      >
                        Approve
                      </Button>

                      <Button
                        onClick={() => updateSellerStatus(seller.id, "blocked")}
                        className="bg-red-500"
                      >
                        Reject
                      </Button>
                    </>
                  )}

                  {seller.status === "approved" && (
                    <Button
                      onClick={() => updateSellerStatus(seller.id, "blocked")}
                      className="bg-red-500"
                    >
                      Block
                    </Button>
                  )}

                  {seller.status === "blocked" && (
                    <Button
                      onClick={() => updateSellerStatus(seller.id, "approved")}
                      className="bg-green-500"
                    >
                      Unblock
                    </Button>
                  )}

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}