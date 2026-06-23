"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Navbar } from "@/components/navigation/navbar"
import { Footer } from "@/components/navigation/footer"
import { Package, Truck, CheckCircle, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"

type OrderItem = {
  id: number
  product_name: string
  quantity: number
  price: number
  image: string   // ✅ ADD THIS LINE
}

type Order = {
  id: number
  created_at: string
  status: string
  items: OrderItem[]
  total: number
}

export default function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    if (!user) return

    const fetchOrders = async () => {
      const res = await fetch(`http://localhost:5000/api/orders/user/${user.id}`)
      const data = await res.json()

      const grouped: any = {}

      data.forEach((item: any) => {
        const orderId = item.order_id || item.id

        if (!grouped[orderId]) {
          grouped[orderId] = {
            id: orderId,
            created_at: item.created_at,
            status: item.order_status,
            items: [],
            total: 0
          }
        }

       grouped[orderId].items.push({
  id: item.item_id,
  product_name: item.product_name,
  quantity: item.quantity,
  price: item.price,
  image: item.image   // ✅ ADD THIS
})

        grouped[orderId].total += item.price * item.quantity
      })

      setOrders(Object.values(grouped))
    }

    fetchOrders()
  }, [user])

  const getStatusIcon = (status: string) => {
    if (status === "pending") return <Clock className="w-4 h-4" />
    if (status === "shipped") return <Truck className="w-4 h-4" />
    return <CheckCircle className="w-4 h-4" />
  }

  const getStatusColor = (status: string) => {
    if (status === "pending") return "bg-yellow-100 text-yellow-700"
    if (status === "shipped") return "bg-blue-100 text-blue-700"
    return "bg-green-100 text-green-700"
  }

  return (
    <div>
      <Navbar />

      {/* BACKGROUND */}
      <main className="min-h-screen p-6 bg-gradient-to-br from-pink-50 via-white to-purple-50">
        <h1 className="text-3xl font-bold mb-8 text-center text-[#9f2089]">
          My Orders
        </h1>

        <div className="space-y-6 max-w-4xl mx-auto">
          {orders.map(order => (
            <div key={order.id} className="bg-white/90 backdrop-blur rounded-2xl shadow-lg border p-6 hover:shadow-xl transition">

              {/* HEADER */}
              <div className="flex justify-between items-center mb-5">
                <div>
                  <p className="font-semibold text-lg">Order #{order.id}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(order.created_at).toDateString()}
                  </p>
                </div>

                <Badge className={`flex items-center gap-1 px-3 py-1 ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  {order.status}
                </Badge>
              </div>

              {/* ITEMS */}
              <div className="space-y-4">
                {order.items.map(item => (
                  <div key={item.id} className="flex justify-between items-center bg-gray-50 rounded-xl p-3 hover:bg-gray-100 transition">

                    <div className="flex items-center gap-4">

                      {/* IMAGE */}
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-white border flex items-center justify-center">
                        {item.image? (
                       <img
  src={
    item.image
      ?`http://localhost:5000/uploads/${item.image}`
      : "/placeholder.png"
  }
  alt={item.product_name}
  className="w-16 h-16 object-cover rounded"
  onError={(e: any) => {
    e.target.src = "/placeholder.png"
  }}
/>
                        ) : (
                          <Package className="w-5 h-5 text-gray-400" />
                        )}
                      </div>

                      <div>
                        <p className="font-medium text-gray-800">{item.product_name}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                    </div>

                    <p className="font-semibold text-gray-800 text-lg">
                      ₹{Number(item.price)}
                    </p>
                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="flex justify-between items-center mt-6 pt-4 border-t">
                <p className="text-lg font-semibold">Total</p>
                <p className="text-2xl font-bold text-[#9f2089]">₹{order.total}</p>
              </div>

            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}