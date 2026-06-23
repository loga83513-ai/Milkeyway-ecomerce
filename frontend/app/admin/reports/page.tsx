"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, IndianRupee, Users, Store, Package, Star } from "lucide-react"

export default function AdminReportsPage() {
  const monthlyRevenue = [
    { month: "Jan", revenue: 245000, orders: 456 },
    { month: "Feb", revenue: 312000, orders: 523 },
    { month: "Mar", revenue: 398000, orders: 678 },
    { month: "Apr", revenue: 445000, orders: 756 },
    { month: "May", revenue: 523000, orders: 892 },
    { month: "Jun", revenue: 687000, orders: 1024 }
  ]

  const topSellers = [
    { name: "Ethnic Treasures", revenue: 245000, orders: 234, growth: 28 },
    { name: "Men's World", revenue: 198000, orders: 189, growth: 15 },
    { name: "Fashion Hub", revenue: 167000, orders: 156, growth: 22 },
    { name: "Style Street", revenue: 145000, orders: 134, growth: -5 },
    { name: "Beauty Box", revenue: 123000, orders: 112, growth: 18 }
  ]

  const topProducts = [
    { name: "Banarasi Silk Saree", sales: 567, revenue: 736233, category: "Women Ethnic" },
    { name: "Cotton T-Shirt Pack", sales: 489, revenue: 145211, category: "Men" },
    { name: "Wireless Earbuds", sales: 423, revenue: 337977, category: "Electronics" },
    { name: "Designer Kurti", sales: 398, revenue: 517802, category: "Women Ethnic" },
    { name: "Running Shoes", sales: 345, revenue: 241155, category: "Footwear" }
  ]

  const categoryStats = [
    { name: "Women Ethnic", sales: 3456, percentage: 35 },
    { name: "Men", sales: 2345, percentage: 24 },
    { name: "Electronics", sales: 1567, percentage: 16 },
    { name: "Home & Kitchen", sales: 1234, percentage: 12 },
    { name: "Others", sales: 1298, percentage: 13 }
  ]

  const maxRevenue = Math.max(...monthlyRevenue.map(d => d.revenue))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-muted-foreground">Detailed platform performance insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold text-foreground mt-1">₹26.1L</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" /> +31% vs last 6 months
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
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold text-foreground mt-1">12,456</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" /> +18% growth
                </p>
              </div>
              <div className="p-3 rounded-lg bg-blue-100">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Sellers</p>
                <p className="text-2xl font-bold text-foreground mt-1">1,847</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" /> +12% growth
                </p>
              </div>
              <div className="p-3 rounded-lg bg-purple-100">
                <Store className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
                <p className="text-2xl font-bold text-foreground mt-1">₹847</p>
                <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                  <TrendingDown className="h-3 w-3" /> -3% vs last month
                </p>
              </div>
              <div className="p-3 rounded-lg bg-orange-100">
                <Package className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Monthly Revenue Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-4 h-64">
            {monthlyRevenue.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center">
                <div className="w-full flex justify-center mb-2">
                  <div
                    className="w-12 bg-gradient-to-t from-[#9f2089] to-[#c44569] rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: `${(data.revenue / maxRevenue) * 200}px` }}
                  />
                </div>
                <p className="text-sm font-medium text-foreground">{data.month}</p>
                <p className="text-xs text-muted-foreground">₹{(data.revenue / 1000).toFixed(0)}K</p>
                <p className="text-xs text-muted-foreground">{data.orders} orders</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Sellers */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Performing Sellers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topSellers.map((seller, index) => (
                <div key={seller.name} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                  <span className="text-lg font-bold text-[#9f2089] w-6">#{index + 1}</span>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{seller.name}</p>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span>₹{(seller.revenue / 1000).toFixed(0)}K revenue</span>
                      <span>{seller.orders} orders</span>
                    </div>
                  </div>
                  <span className={`flex items-center gap-1 text-sm ${
                    seller.growth >= 0 ? "text-green-600" : "text-red-600"
                  }`}>
                    {seller.growth >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                    {Math.abs(seller.growth)}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.name} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                  <span className="text-lg font-bold text-[#9f2089] w-6">#{index + 1}</span>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₹{(product.revenue / 1000).toFixed(0)}K</p>
                    <p className="text-sm text-muted-foreground">{product.sales} sold</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Sales by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {categoryStats.map((category) => (
              <div key={category.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{category.name}</span>
                  <span className="text-muted-foreground">{category.sales} sales ({category.percentage}%)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-[#9f2089] to-[#c44569] h-3 rounded-full transition-all"
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
