"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { SellerSidebar } from "@/components/seller/seller-sidebar"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Package } from "lucide-react"

interface SellerOrder {
  id: string
  customer: string
  product: string
  quantity: number
  amount: number
  status: "confirmed" | "shipped" | "delivered"
  date: string
  address: string
  image?: string
}

export default function SellerOrdersPage() {
  const { seller } = useAuth()
  const router = useRouter()
  const [orders, setOrders] = useState<SellerOrder[]>([])
  const [filter, setFilter] = useState<"all" | "pending" | "shipped" | "delivered">("all")
  const [page, setPage] = useState(1)
  const limit = 10

  useEffect(() => {
    if (!seller) {
      router.push("/seller/login")
      return
    }

    const fetchOrders = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/orders/seller/${seller.id}`)
        const data = await res.json()

        const formatted = data.map((o: any) => ({
  id: "ORD-" + o.id,
  customer: o.customer,
  product: o.product,
  quantity: o.quantity,
  amount: o.amount,
  status: (o.order_status || o.status || "")
    .toLowerCase()
    .trim(),
  date: new Date(o.date).toISOString().split("T")[0],
  address: o.address || "N/A",
  image: o.image
}))

        setOrders(formatted)
      } catch (err) {
        console.error(err)
        toast.error("Failed to load orders")
      }
    }

    fetchOrders()
  }, [seller, router])

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter(o => o.status === filter)

  const startIndex = (page - 1) * limit
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + limit)

  const updateOrderStatus = async (id: string, newStatus: any) => {
    try {
      const orderId = id.replace("ORD-", "")

      await fetch(`http://localhost:5000/api/orders/status/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      })

      setOrders(prev =>
        prev.map(o =>
          o.id === id ? { ...o, status: newStatus } : o
        )
      )

      toast.success(`Order updated to ${newStatus}`)
    } catch {
      toast.error("Update failed")
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <SellerSidebar />

      <main className="flex-1 p-6">
        <div className="max-w-6xl mx-auto">

          {/* 🔥 HEADER */}
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-[#9f2089]">
                Seller Orders
              </h1>
              <p className="text-gray-500 text-xs">
                Manage your orders easily
              </p>
            </div>

            <select
              value={filter}
              onChange={(e: any) => {
                setFilter(e.target.value)
                setPage(1)
              }}
              className="border rounded-lg px-3 py-1 text-sm"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>

          {/* 🔥 LIST */}
          <div className="grid grid-cols-6 text-xs font-semibold text-gray-500 px-3 mb-2">
  <div>Product</div>
  <div>Customer</div>
  <div className="text-center">Qty</div>
  <div className="text-center">Amount</div>
  <div className="text-center">Status</div>
  <div className="text-center">Action</div>
</div>
          <div className="space-y-3">
            {paginatedOrders.map((order) => (
             <div
  key={`${order.id}-${order.product}`}
  className="bg-white rounded-xl shadow-sm p-3 grid grid-cols-6 items-center gap-4"
>

  {/* PRODUCT */}
  <div className="flex items-center gap-2">
    <img
      src={
        order.image
          ? `http://localhost:5000/uploads/${order.image}`
          : "/placeholder.png"
      }
      className="w-10 h-10 object-cover rounded"
    />
    <div>
      <p className="text-sm font-medium">{order.product}</p>
      <p className="text-xs text-gray-400">{order.id}</p>
    </div>
  </div>

  {/* CUSTOMER */}
  <div className="text-sm text-gray-600">
    {order.customer}
  </div>

  {/* QTY */}
  <div className="text-center">
    {order.quantity}
  </div>

  {/* AMOUNT */}
  <div className="text-center font-semibold text-[#9f2089]">
    ₹{order.amount}
  </div>

  {/* STATUS */}
  <div className="text-center">
    <span
      className={`px-2 py-1 text-xs rounded-full
        ${
          order.status === "confirmed"
            ? "bg-yellow-100 text-yellow-700"
            : order.status === "shipped"
            ? "bg-blue-100 text-blue-700"
            : "bg-green-100 text-green-700"
        }`}
    >
      {order.status}
    </span>
  </div>

  {/* ACTION */}
  <div className="text-center">
    {order.status === "confirmed" && (
      <Button
        size="sm"
        onClick={() => updateOrderStatus(order.id, "shipped")}
        className="bg-blue-500 text-white text-xs"
      >
        Ship
      </Button>
    )}

    {order.status === "shipped" && (
      <Button
        size="sm"
        onClick={() => updateOrderStatus(order.id, "delivered")}
        className="bg-green-500 text-white text-xs"
      >
        Deliver
      </Button>
    )}
  </div>

</div>
            ))}
          </div>

          {/* 🔥 PAGINATION */}
          <div className="flex justify-center items-center gap-3 mt-6">

            <button
              onClick={() => setPage(prev => Math.max(prev - 1, 1))}
              className="px-3 py-1 text-sm bg-gray-200 rounded-md"
            >
              Prev
            </button>

            <span className="text-sm font-medium">
              Page {page}
            </span>

            <button
              onClick={() => setPage(prev => prev + 1)}
              className="px-3 py-1 text-sm bg-[#9f2089] text-white rounded-md"
            >
              Next
            </button>

          </div>

        </div>
      </main>
    </div>
  )
}