"use client"
import { useState, useEffect } from "react" 
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Store, Package, ShoppingCart, IndianRupee, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
  const { admin } = useAuth()

 const [stats, setStats] = useState<any[]>([])
const [recentOrders, setRecentOrders] = useState<any[]>([])
const [recentUsers, setRecentUsers] = useState<any[]>([])
useEffect(() => {
  const fetchDashboard = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/dashboard")
     const data = await res.json()

setRecentUsers(data.recentUsers || [])
      // 🔥 SET STATS
      setStats([
        {
          title: "Total Users",
          value: data.totalUsers,
          icon: Users,
          change: "Live",
          color: "bg-blue-500",
        },
        {
          title: "Active Sellers",
          value: data.totalSellers,
          icon: Store,
          change: "Live",
          color: "bg-green-500",
        },
        {
          title: "Total Orders",
          value: data.totalOrders,
          icon: ShoppingCart,
          change: "Live",
          color: "bg-orange-500",
        },
        {
          title: "Total Revenue",
          value: `₹${data.totalRevenue}`,
          icon: IndianRupee,
          change: "Live",
          color: "bg-pink-500",
        },
      ])

      setRecentOrders(data.recentOrders)
      setRecentUsers(data.recentUsers)

    } catch (err) {
      console.error(err)
    }
  }

  fetchDashboard()
}, [])

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {admin?.name}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s an overview of your platform
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                  <p className="text-xs text-green-600 mt-1">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Seller Applications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Seller Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
     {recentUsers?.map((user: any) => (
  <div key={user.email} className="flex justify-between p-3 bg-muted/50 rounded-lg">
    <div>
      <p className="font-medium">{user.name}</p>
      <p className="text-sm text-gray-500">{user.email}</p>
    </div>
    <p className="text-xs text-gray-400">
      {new Date(user.created_at).toISOString().split("T")[0]}
    </p>
  </div>
))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
             {recentOrders?.map((order: any) => (
  <div key={order.id} className="flex justify-between p-3 bg-muted/50 rounded-lg">
    <div>
      <p className="font-medium">ORD-{order.id}</p>
      <p className="text-sm text-gray-500">{order.customer}</p>
    </div>
    <div className="text-right">
      <p>₹{order.amount}</p>
      <span>{order.status}</span>
    </div>
  </div>
))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a
              href="/admin/sellers"
              className="p-4 bg-green-100 rounded-lg text-center hover:bg-green-200 transition-colors"
            >
              <Store className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <p className="font-medium text-foreground">Manage Sellers</p>
            </a>
            <a
              href="/admin/users"
              className="p-4 bg-blue-100 rounded-lg text-center hover:bg-blue-200 transition-colors"
            >
              <Users className="h-8 w-8 mx-auto text-blue-600 mb-2" />
              <p className="font-medium text-foreground">Manage Users</p>
            </a>
            <a
              href="/admin/products"
              className="p-4 bg-purple-100 rounded-lg text-center hover:bg-purple-200 transition-colors"
            >
              <Package className="h-8 w-8 mx-auto text-purple-600 mb-2" />
              <p className="font-medium text-foreground">All Products</p>
            </a>
            <a
              href="/admin/reports"
              className="p-4 bg-orange-100 rounded-lg text-center hover:bg-orange-200 transition-colors"
            >
              <TrendingUp className="h-8 w-8 mx-auto text-orange-600 mb-2" />
              <p className="font-medium text-foreground">View Reports</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
