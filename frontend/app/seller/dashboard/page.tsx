"use client"

import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, IndianRupee, TrendingUp, Eye, Star } from "lucide-react"
import { useEffect, useState } from "react"

export default function SellerDashboard() {
  const { seller } = useAuth()
  const [dashboard, setDashboard] = useState<any>(null)
  

  // ✅ FIRST useEffect
  useEffect(() => {
    if (!seller?.id) return

    fetch(`http://localhost:5000/api/products/dashboard/${seller.id}`)
      .then(res => res.json())
      .then(data => {
        console.log("🔥 DASHBOARD DATA:", data)
        setDashboard(data)
      })
      .catch(err => console.error(err))
  }, [seller])

  // ✅ THEN stats
  const stats = [
    {
      title: "Total Products",
      value: dashboard?.totalProducts || 0,
      icon: Package,
      change: "Live data",
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Total Orders",
      value: dashboard?.totalOrders || 0,
      icon: ShoppingCart,
      change: "Live data",
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Total Revenue",
      value: `₹${dashboard?.totalRevenue || 0}`,
      icon: IndianRupee,
      change: "Live data",
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    }
  ]

  // ✅ LAST loading check
  if (!dashboard) {
    return <div>Loading dashboard...</div>
  }


  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {seller?.name}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here&apos;s what&apos;s happening with your store today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
            {dashboard.recentOrders?.map((order: any) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div>
                   <p>{order.product_name || "Product"}</p>
<p>{order.id}</p>
                  </div>
                  <div className="text-right">
                   <p>₹{order.total_amount}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      order.status === "Delivered" 
                        ? "bg-green-100 text-green-700"
                        : order.status === "Shipped"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboard.topProducts?.map((product: any, index: number) => (
                <div
                  key={product.product_name}
                  className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg"
                >
                  <span className="text-lg font-bold text-muted-foreground w-6">
                    #{index + 1}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{product.name}</p>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" /> {product.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <ShoppingCart className="h-3 w-3" /> {product.sold} sold
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" /> {product.rating}
                      </span>
                    </div>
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
              href="/seller/products/add"
              className="p-4 bg-[#9f2089]/10 rounded-lg text-center hover:bg-[#9f2089]/20 transition-colors"
            >
              <Package className="h-8 w-8 mx-auto text-[#9f2089] mb-2" />
              <p className="font-medium text-foreground">Add Product</p>
            </a>
            <a
              href="/seller/orders"
              className="p-4 bg-blue-100 rounded-lg text-center hover:bg-blue-200 transition-colors"
            >
              <ShoppingCart className="h-8 w-8 mx-auto text-blue-600 mb-2" />
              <p className="font-medium text-foreground">View Orders</p>
            </a>
            <a
              href="/seller/analytics"
              className="p-4 bg-green-100 rounded-lg text-center hover:bg-green-200 transition-colors"
            >
              <TrendingUp className="h-8 w-8 mx-auto text-green-600 mb-2" />
              <p className="font-medium text-foreground">Analytics</p>
            </a>
            <a
              href="/seller/settings"
              className="p-4 bg-orange-100 rounded-lg text-center hover:bg-orange-200 transition-colors"
            >
              <Star className="h-8 w-8 mx-auto text-orange-600 mb-2" />
              <p className="font-medium text-foreground">Settings</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
