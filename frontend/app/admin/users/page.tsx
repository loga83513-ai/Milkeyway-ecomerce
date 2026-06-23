"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { Search, Ban, CheckCircle, Users } from "lucide-react"

interface User {
  id: string
  referralId: string
  name: string
  phone: string
  email: string
  joinDate: string
  orders: number
  status: "active" | "blocked"
  introducerName?: string
  introducerReferralId?: string
  totalCount?: number   // ✅ ADD
  activeTotal?: number
  position?:string 
  orgPassword?: string
  // ✅ ADD
}

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("")
 const [users, setUsers] = useState<User[]>([])
 const [prefix, setPrefix] = useState("")
 const [currentPage, setCurrentPage] = useState(1)
const usersPerPage = 10
 

// ✅ ADD THIS
const activeCount = users.filter(u => u.status === "active").length
const blockedCount = users.filter(u => u.status === "blocked").length
useEffect(() => {
  const fetchUsers = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/admin/users")

    const data = await res.json()
    console.log("API RESPONSE 👉", data) // 🔥 DEBUG

    // ✅ SAFE CHECK
    if (!Array.isArray(data)) {
      console.error("❌ Not array:", data)
      toast.error("Failed to load users ❌")
      return
    }
const formatted = data.map((u: any) => ({
  id: "u" + u.id,
  referralId: u.referral_id, // ✅ NEW
  name: u.name,
  phone: u.phone,
  email: u.email,
  joinDate: new Date(u.created_at).toISOString().split("T")[0],
  orders: u.orders,
  status: u.status || "active",
  introducerName: u.introducer_name, // ✅ NEW
  introducerReferralId: u.introducer_referral_id,
  totalCount: u.tot_count,   // ✅ ADD
  activeTotal: u.active_total,  // ✅ NEW
  position: u.position === "L" ? "Left" : u.position === "R" ? "Right" : "-",
  orgPassword: u.org_password 
}))
    setUsers(formatted)

  } catch (err) {
    console.error(err)
    toast.error("Failed to load users ❌")
  }
}
  fetchUsers()
}, [])
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.phone.includes(searchQuery)
  )

const toggleUserStatus = async (id: string) => {
  const userId = id.replace("u", "")

  const user = users.find(u => u.id === id)
  if (!user) return;
  const newStatus = user?.status === "active" ? "blocked" : "active"

  try {
    await fetch(`http://localhost:5000/api/admin/users/${userId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    })

    setUsers(prev =>
      prev.map(u =>
        u.id === id ? { ...u, status: newStatus as any } : u
      )
    )

    toast.success("User status updated ✅")
  } catch {
    toast.error("Update failed ❌")
  }
}
const totalPages = Math.ceil(filteredUsers.length / usersPerPage)

const startIndex = (currentPage - 1) * usersPerPage
const paginatedUsers = filteredUsers.slice(
  startIndex,
  startIndex + usersPerPage
)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">User Management</h1>
        <p className="text-muted-foreground">Manage registered users</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{users.length}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{activeCount}</p>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <Ban className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{blockedCount}</p>
                <p className="text-sm text-muted-foreground">Blocked Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      {/* <Card>
        <CardContent className="p-4">
         
        </CardContent>
      </Card> */}


     {/* Users Table */}
<Card>
  <CardHeader className="flex flex-row items-center justify-between">
  
  {/* LEFT SIDE TITLE */}
  <CardTitle className="text-lg">
    All Users ({filteredUsers.length})
  </CardTitle>

  {/* RIGHT SIDE SEARCH */}
  <div className="relative w-56 ml-auto mr-4">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
    <Input
      type="text"
      placeholder="Search..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="pl-10"
    />
  </div>

</CardHeader>

  <CardContent>

  {/* DESKTOP TABLE */}
  <div className="overflow-x-auto touch-pan-x">
      <table className="min-w-[1200px] w-max">
        
        {/* ✅ FIXED HEADER ORDER */}
        <thead className="bg-[#9f2089]/90 text-white">
  <tr>
    <th className="text-left py-3 px-4 font-semibold">S.No</th>
    <th className="text-left py-3 px-4 font-semibold">User</th>
    <th className="text-left py-3 px-4 font-semibold">Introducer</th>
    <th className="text-left py-3 px-4 font-semibold">Position</th>
    <th className="text-left py-3 px-4 font-semibold">Password</th>
    <th className="text-left py-3 px-4 font-semibold">Contact</th>
    <th className="text-left py-3 px-4 font-semibold">Total</th>
    <th className="text-left py-3 px-4 font-semibold">Active</th>
    <th className="text-left py-3 px-4 font-semibold">Orders</th>
    <th className="text-left py-3 px-4 font-semibold">Status</th>
    <th className="text-left py-3 px-4 font-semibold">Joined</th>
    <th className="text-left py-3 px-4 font-semibold">Actions</th>
  </tr>
</thead>
        <tbody>
        {paginatedUsers.map((user, index) => (
            <tr key={user.id} className="border-b border-border hover:bg-muted/50">
              <td className="py-3 px-4 font-medium text-[#9f2089]">
  {startIndex + index + 1}
</td>
              
              {/* USER */}
              <td className="py-3 px-4">
                <p className="font-medium text-foreground">{user.name}</p>
                <p className="text-sm text-muted-foreground">
                  Ref ID: {user.referralId}
                </p>
              </td>
              {/* INTRODUCER ✅ CORRECT PLACE */}
              <td className="py-3 px-4">
                {user.introducerName ? (
                  <>
                    <p className="text-sm">{user.introducerName}</p>
                    <p className="text-xs text-muted-foreground">
                      {user.introducerReferralId}
                    </p>
                  </>
                ) : (
                  <span className="text-muted-foreground text-sm">—</span>
                )}
              </td>
              
              <td className="py-3 px-4">{user.position}</td>
              <td className="py-3 px-4">
  <span className="font-mono text-sm">
    {user.orgPassword || "-"}
  </span>
</td>

              {/* CONTACT ✅ FIXED */}
              <td className="py-3 px-4">
                <p className="text-sm">{user.email}</p>
                <p className="text-sm text-muted-foreground">
                  +91 {user.phone}
                </p>
              </td>
              <td className="py-3 px-4">{user.totalCount || 0}</td>
<td className="py-3 px-4">{user.activeTotal || 0}</td>


              {/* ORDERS */}
              <td className="py-3 px-4">{user.orders}</td>

              {/* STATUS */}
              <td className="py-3 px-4">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  user.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}>
                  {user.status === "active" ? "Active" : "Inactive"}
                </span>
              </td>
              
              {/* JOINED */}
              <td className="py-3 px-4 text-muted-foreground">
                {user.joinDate}
              </td>

              

              {/* ACTIONS */}
              <td className="py-3 px-4 flex gap-2">

  {/* EDIT */}
  <Button
    size="sm"
    variant="outline"
    onClick={() => {
      const userId = user.id.replace("u", "")
      window.location.href = `/user/dashboard/accounts/profile?adminEdit=true&userId=${userId}`
    }}
  >
    Edit
  </Button>

  {/* LOGIN */}
  <Button
    size="sm"
    className="bg-blue-600 text-white"
    onClick={async () => {
      const userId = user.id.replace("u", "")

      try {
        const res = await fetch(
          `http://localhost:5000/api/admin/login-as-user/${userId}`
        )

        const data = await res.json()

        if (!data.success) throw new Error()

        // 🔥 SAVE USER (IMPORTANT)
        localStorage.setItem("user", JSON.stringify(data.user))

        // 🔥 REDIRECT TO USER PANEL
        window.location.href = "/user/dashboard"

      } catch {
        alert("Login failed ❌")
      }
    }}
  >
    Login
  </Button>

  {/* BLOCK */}
  <Button
    size="sm"
    variant="outline"
    onClick={() => toggleUserStatus(user.id)}
    className={
      user.status === "active"
        ? "text-red-600 border-red-600"
        : "text-green-600 border-green-600"
    }
  >
    {user.status === "active" ? "Block" : "Unblock"}
  </Button>

</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* MOBILE USERS CARDS */}
<div className="md:hidden space-y-4">

  {paginatedUsers.map((user) => (
    <div key={user.id} className="border rounded-xl p-4 shadow-sm bg-white space-y-3">

      {/* TOP */}
      <div className="flex justify-between items-start">
        <div>
          <p className="font-semibold text-lg">{user.name}</p>
          <p className="text-xs text-muted-foreground">
            Ref: {user.referralId}
          </p>
        </div>

        <span className={`px-2 py-1 text-xs rounded-full ${
          user.status === "active"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}>
          {user.status === "active" ? "Active" : "Blocked"}
        </span>
      </div>

      {/* INFO GRID */}
      <div className="grid grid-cols-2 gap-2 text-sm">
        <p><b>📞</b> {user.phone}</p>
        <p><b>📦</b> Orders: {user.orders}</p>
        <p><b>👤</b> {user.introducerName || "-"}</p>
        <p><b>📍</b> {user.position}</p>
        <p><b>👥</b> Total: {user.totalCount || 0}</p>
        <p><b>✅</b> Active: {user.activeTotal || 0}</p>
      </div>

      {/* CONTACT */}
      <div className="text-sm">
        <p className="text-muted-foreground">{user.email}</p>
        <p className="text-xs text-muted-foreground">
          Joined: {user.joinDate}
        </p>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-2 pt-2">

        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            const userId = user.id.replace("u", "")
            window.location.href = `/user/dashboard/accounts/profile?adminEdit=true&userId=${userId}`
          }}
        >
          Edit
        </Button>

        <Button
          size="sm"
          className="bg-blue-600 text-white"
          onClick={async () => {
            const userId = user.id.replace("u", "")
            const res = await fetch(`http://localhost:5000/api/admin/login-as-user/${userId}`)
            const data = await res.json()
            localStorage.setItem("user", JSON.stringify(data.user))
            window.location.href = "/user/dashboard"
          }}
        >
          Login
        </Button>

        <Button
          size="sm"
          variant="outline"
          onClick={() => toggleUserStatus(user.id)}
          className={
            user.status === "active"
              ? "text-red-600 border-red-600"
              : "text-green-600 border-green-600"
          }
        >
          {user.status === "active" ? "Block" : "Unblock"}
        </Button>

      </div>
    </div>
  ))}

</div>
        </CardContent>
        {/* PAGINATION */}
{/* PAGINATION */}
<div className="flex flex-col items-center justify-center gap-4 py-6 border-t">

  {/* Page info */}
  <p className="text-sm text-muted-foreground">
    Showing page <span className="font-semibold">{currentPage}</span> of{" "}
    <span className="font-semibold">{totalPages}</span>
  </p>

  {/* Buttons */}
  <div className="flex items-center gap-1">

    {/* PREV */}
    <Button
      variant="outline"
      size="sm"
      disabled={currentPage === 1}
      onClick={() => setCurrentPage(p => p - 1)}
    >
      Prev
    </Button>

    {/* PAGE NUMBERS */}
    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
      <button
        key={page}
        onClick={() => setCurrentPage(page)}
        className={`w-9 h-9 rounded-md text-sm font-medium transition
          ${currentPage === page
            ? "bg-black text-white shadow"
            : "hover:bg-gray-100 border"
          }`}
      >
        {page}
      </button>
    ))}

    {/* NEXT */}
    <Button
      variant="outline"
      size="sm"
      disabled={currentPage === totalPages}
      onClick={() => setCurrentPage(p => p + 1)}
    >
      Next
    </Button>

  </div>
</div>
      </Card>
    </div>
  )
}
