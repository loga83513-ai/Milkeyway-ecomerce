"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Search, Store, CheckCircle, XCircle, Ban, Clock } from "lucide-react"

export default function AdminSellersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "blocked">("all")
  const [sellers, setSellers] = useState<any[]>([])

  // ✅ FETCH SELLERS FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/sellers")
      .then(res => res.json())
      .then(data => setSellers(data))
      .catch(err => {
        console.error(err)
        toast.error("Failed to load sellers ❌")
      })
  }, [])

  // ✅ FILTER LOGIC
  const filteredSellers = sellers.filter((seller) => {
    const matchesSearch =
      seller.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seller.company_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      seller.email?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter = filter === "all" || seller.status === filter

    return matchesSearch && matchesFilter
  })

  // ✅ LOCAL STATUS UPDATE (UI only)
  const updateSellerStatus = (id: number, newStatus: "approved" | "rejected" | "blocked") => {
    setSellers(prev =>
      prev.map(s =>
        s.id === id ? { ...s, status: newStatus } : s
      )
    )

    toast.success(`Seller ${newStatus} successfully`)
  }

  const pendingCount = sellers.filter(s => s.status === "pending").length
  const approvedCount = sellers.filter(s => s.status === "approved").length
  const blockedCount = sellers.filter(s => s.status === "blocked").length

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Seller Management</h1>
        <p className="text-muted-foreground">Manage and approve seller applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card onClick={() => setFilter("all")}>
          <CardContent className="p-4 flex items-center gap-3">
            <Store className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-2xl font-bold">{sellers.length}</p>
              <p className="text-sm">Total Sellers</p>
            </div>
          </CardContent>
        </Card>

        <Card onClick={() => setFilter("pending")}>
          <CardContent className="p-4 flex items-center gap-3">
            <Clock className="h-5 w-5 text-yellow-600" />
            <div>
              <p className="text-2xl font-bold">{pendingCount}</p>
              <p className="text-sm">Pending</p>
            </div>
          </CardContent>
        </Card>

        <Card onClick={() => setFilter("approved")}>
          <CardContent className="p-4 flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <div>
              <p className="text-2xl font-bold">{approvedCount}</p>
              <p className="text-sm">Approved</p>
            </div>
          </CardContent>
        </Card>

        <Card onClick={() => setFilter("blocked")}>
          <CardContent className="p-4 flex items-center gap-3">
            <Ban className="h-5 w-5 text-red-600" />
            <div>
              <p className="text-2xl font-bold">{blockedCount}</p>
              <p className="text-sm">Blocked</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
            <Input
              placeholder="Search by name, company or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Sellers ({filteredSellers.length})
          </CardTitle>
        </CardHeader>

        <CardContent>
          <table className="w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Company</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredSellers.map((seller) => (
                <tr key={seller.id}>
                  <td>{seller.name}</td>

                  {/* ✅ company name */}
                  <td>{seller.company_name}</td>

                  <td>{seller.email}</td>

                  {/* ✅ date */}
                  <td>
                    {seller.created_at
                      ? new Date(seller.created_at).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td>{seller.status}</td>

                  <td className="flex gap-2">
                    <Button onClick={() => updateSellerStatus(seller.id, "approved")}>
                      Approve
                    </Button>

                    <Button onClick={() => updateSellerStatus(seller.id, "blocked")}>
                      Block
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}