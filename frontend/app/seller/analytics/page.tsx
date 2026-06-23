"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { SellerSidebar } from "@/components/seller/seller-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, IndianRupee, Package, ShoppingCart, Eye } from "lucide-react"

export default function SellerAnalyticsPage() {
  const { seller } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!seller) {
      router.push("/seller/login")
    }
  }, [seller, router])

  if (!seller) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-[#9f2089] border-t-transparent rounded-full" />
      </div>
    )
  }

  const monthlyData = [
    { month: "Jan", sales: 12500, orders: 45 },
    { month: "Feb", sales: 15800, orders: 52 },
    { month: "Mar", sales: 18200, orders: 61 },
    { month: "Apr", sales: 22400, orders: 78 },
    { month: "May", sales: 28900, orders: 95 },
    { month: "Jun", sales: 45230, orders: 156 }
  ]

  const topProducts = [
    { name: "Banarasi Silk Saree", sales: 45, revenue: 58455, growth: 23 },
    { name: "Cotton Kurti", sales: 38, revenue: 17062, growth: 15 },
    { name: "Designer Blouse", sales: 28, revenue: 9772, growth: -5 },
    { name: "Palazzo Set", sales: 32, revenue: 22368, growth: 18 }
  ]

  const maxSales = Math.max(...monthlyData.map(d => d.sales))

  return (
    <div className="flex min-h-screen bg-muted/30">
      <SellerSidebar />
      
      <main className="flex-1 p-6">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">Track your store performance</p>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold text-foreground mt-1">₹1,43,030</p>
                    <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3" /> +18% vs last month
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-green-100">
                    <IndianRupee className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Orders</p>
                    <p className="text-2xl font-bold text-foreground mt-1">487</p>
                    <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3" /> +12% vs last month
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-100">
                    <ShoppingCart className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Products Sold</p>
                    <p className="text-2xl font-bold text-foreground mt-1">612</p>
                    <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                      <TrendingUp className="h-3 w-3" /> +8% vs last month
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-purple-100">
                    <Package className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Store Views</p>
                    <p className="text-2xl font-bold text-foreground mt-1">8,432</p>
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <TrendingDown className="h-3 w-3" /> -3% vs last month
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-orange-100">
                    <Eye className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sales Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Monthly Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-64">
                {monthlyData.map((data) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center">
                    <div className="w-full flex justify-center mb-2">
                      <div
                        className="w-12 bg-[#9f2089] rounded-t-lg transition-all hover:bg-[#7a1968]"
                        style={{ height: `${(data.sales / maxSales) * 200}px` }}
                      />
                    </div>
                    <p className="text-xs font-medium text-foreground">{data.month}</p>
                    <p className="text-xs text-muted-foreground">₹{(data.sales / 1000).toFixed(1)}K</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Products */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top Performing Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Product</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Units Sold</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Revenue</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProducts.map((product, index) => (
                      <tr key={product.name} className="border-b border-border hover:bg-muted/50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-muted-foreground">#{index + 1}</span>
                            <span className="font-medium">{product.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">{product.sales}</td>
                        <td className="py-3 px-4 font-medium">₹{product.revenue.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <span className={`flex items-center gap-1 text-sm ${
                            product.growth >= 0 ? "text-green-600" : "text-red-600"
                          }`}>
                            {product.growth >= 0 ? (
                              <TrendingUp className="h-4 w-4" />
                            ) : (
                              <TrendingDown className="h-4 w-4" />
                            )}
                            {Math.abs(product.growth)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
