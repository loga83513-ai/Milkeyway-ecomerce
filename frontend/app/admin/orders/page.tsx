"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { Check, X } from "lucide-react"

interface Order {
  id: string
  customer: string
   customer_id?: number   // ✅ ADD
  product: string
  amount: number
  status: string
  date: string
  image?: string

  // ✅ ADD THIS
  transaction_id?: string
  
  // ✅ ADD THIS
  upi_mode?: string
  payment_method?: string
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState<"all" | "pending_payment" | "confirmed" | "rejected">("all")
  const [selectedItems, setSelectedItems] = useState<any[]>([])
const [showModal, setShowModal] = useState(false)

  useEffect(() => {
const fetchOrders = async () => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/orders/admin?page=${page}`
    )
    const data = await res.json()
const formatted = data.map((o: any) => ({
  id: "ORD-" + o.id,
  customer: o.customer,
  customer_id: o.customer_id,  
  product: o.product,
  amount: o.amount,
  status: o.status,
  date: new Date(o.date).toISOString().split("T")[0],
  image: o.image,

  transaction_id: o.transaction_id,

  // ❌ YOU MISSED THIS
  upi_mode: o.upi_mode,
  payment_method: o.payment_method
}))

    setOrders(formatted)
  } catch (err) {
    console.error(err)
    toast.error("Failed to load orders")
  }
}

  fetchOrders()
}, [page])
 const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter(o => o.status === filter)

 return (
  <div className="p-6 bg-gradient-to-br from-gray-50 via-white to-purple-50 min-h-screen">

    {/* 🔥 HEADER */}
    <div className="mb-8 flex items-center justify-between">
  
  {/* LEFT SIDE */}
  <div>
    <h1 className="text-3xl font-bold bg-gradient-to-r from-[#9f2089] to-purple-600 bg-clip-text text-transparent">
      Admin Orders
    </h1>
    <p className="text-gray-500 text-sm">
      Monitor all platform orders
    </p>
  </div>

  {/* RIGHT SIDE (current filter position) */}
  <select
    value={filter}
    onChange={(e: any) => setFilter(e.target.value)}
    className="border border-gray-200 shadow-sm rounded-lg px-3 py-2 text-sm"
  >
    <option value="all">All</option>
    <option value="pending_payment">Pending</option>
    <option value="confirmed">Confirmed</option>
    <option value="rejected">Rejected</option>
  </select>

</div>
    <div className="flex gap-4 mb-4">
  <div className="bg-white shadow rounded-xl px-4 py-2 text-sm">
    Total Orders: {orders.length}
  </div>
  <div className="bg-yellow-100 px-4 py-2 rounded-xl text-sm">
    Pending: {orders.filter(o => o.status==="pending_payment").length}
  </div>
  <div className="bg-green-100 px-4 py-2 rounded-xl text-sm">
    Confirmed: {orders.filter(o => o.status==="confirmed").length}
  </div>
  <div className="bg-red-100 px-4 py-2 rounded-xl text-sm">
    Rejected: {orders.filter(o => o.status==="rejected").length}
  </div>
</div>

    {/* 🔥 TABLE HEADER */}
    <div className="grid grid-cols-8 text-lg font-semibold text-black-500 px-3 mb-2 border-b pb-2">
      <div>Order ID</div>
      <div>Customer</div>
      <div className="text-center">Amount</div>
      <div className="text-center">Transaction id</div>
      <div className="text-center">Mode</div>
      <div className="text-center">Status</div>
      <div className="text-center">Action</div>
       <div className="text-center">View</div>

    </div>

    {/* 🔥 ROWS */}
 <div className="bg-white/70 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-lg p-4">
  <div className="grid gap-4">
      {filteredOrders.map((order) => (
        <div
         key={order.id}
          className="bg-white/80 backdrop-blur-md border border-gray-100 rounded-xl px-4 py-3 grid grid-cols-8 items-center gap-4 hover:shadow-xl hover:scale-[1.01] transition-all duration-200"
        >

          {/* PRODUCT */}
          {/* <div className="flex items-center gap-2">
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
          </div> */}
          {/* ORDER ID */}
<div className="text-sm font-semibold text-gray-800">
  {order.id}
</div>

          {/* CUSTOMER */}
         {/* CUSTOMER */}
<div className="text-sm text-gray-700 font-medium">
  {order.customer}
  <span className="text-sm text-gray-400 ml-1">
    (#{order.customer_id})
  </span>
</div>
          {/* AMOUNT */}
          <div className="text-center font-bold text-sm text-[#9f2089]">
  ₹{order.amount}
</div>

          {/* TRANSACTION */}
          <div className="text-center text-sm font-mono text-blue-600">
  {order.transaction_id || "-"}
</div>

          {/* MODE */}
          <div className="text-center">
            {order.upi_mode ? (
             <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold shadow-sm">
  {order.upi_mode?.toUpperCase()}
</span>
            ) : (
              "-"
            )}
          </div>

          {/* STATUS */}
          <div className="text-center">
           <span
  className={`px-3 py-1 text-sm rounded-full font-semibold shadow-sm
  ${
    order.status === "pending_payment"
      ? "bg-yellow-100 text-yellow-700"
      : order.status === "confirmed"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700"
  }`}
>
  {order.status}
</span>
          </div>

          {/* ACTION */}
          <div className="flex justify-center gap-2">
            {order.status === "pending_payment" && (
              <>
                {/* ✅ APPROVE */}
                <button
                  className="flex items-center gap-1 text-sm bg-gradient-to-r from-green-500 to-green-600 hover:scale-105 text-white px-3 py-1.5 rounded-lg shadow transition"
                  onClick={async () => {
                    await fetch(
                      `http://localhost:5000/api/admin/upi-approve/${order.id.replace("ORD-", "")}`,
                      { method: "PUT" }
                    )
                    toast.success("Approved ✅")
                    location.reload()
                  }}
                >
                  <Check size={12} />
                  Approve
                </button>

                {/* ❌ REJECT */}
                <button
                 className="flex items-center gap-1 text-sm bg-gradient-to-r from-red-500 to-red-600 hover:scale-105 text-white px-3 py-1.5 rounded-lg shadow transition"
                  onClick={async () => {
                    await fetch(
                      `http://localhost:5000/api/admin/upi-reject/${order.id.replace("ORD-", "")}`,
                      { method: "PUT" }
                    )
                    toast.error("Rejected ❌")
                    location.reload()
                  }}
                >
                  <X size={12} />
                  Reject
                </button>
              </>
            )}
          </div>
          {/* VIEW */}
<div className="text-center">
  <button
    className="text-sm bg-gradient-to-r from-blue-500 to-blue-600 hover:scale-105 text-white px-3 py-1.5 rounded-lg shadow transition"
    onClick={async () => {
      const orderId = order.id.replace("ORD-", "")

      const res = await fetch(
        `http://localhost:5000/api/orders/admin/${orderId}/items`
      )
      const data = await res.json()

      setSelectedItems(data)
      setShowModal(true)
    }}
  >
    View Products   {/* ✅ CHANGE */}
  </button>
</div>

        </div>
      ))}

      {/* 🔥 PAGINATION */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={() => setPage(prev => Math.max(prev - 1, 1))}
          className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          Prev
        </button>

        <span className="font-semibold">
          Page {page}
        </span>

        <button
          onClick={() => setPage(prev => prev + 1)}
          className="px-4 py-2 bg-[#9f2089] text-white rounded-lg hover:bg-[#7c186b]"
        >
          Next
        </button>
        {/* 🔥 MODAL OUTSIDE */}
{showModal && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-start pt-20 z-50">
    <div className="bg-white rounded-2xl shadow-xl p-6 w-[420px] max-h-[80vh] overflow-y-auto animate-in fade-in zoom-in-95">

      <h2 className="font-bold mb-3 text-lg">Order Products</h2>

      {selectedItems.map((item, i) => (
        <div key={i} className="flex items-center gap-3 mb-3 p-2 rounded-lg hover:bg-gray-50">
          <img
            src={`http://localhost:5000/uploads/${item.image_url}`}
            className="w-12 h-12 rounded-lg object-cover border"
          />
          <div>
            <p className="text-sm font-medium">{item.product_name}</p>
            <p className="text-xs text-gray-500">
              Qty: {item.quantity} | ₹{item.price}
            </p>
          </div>
        </div>
      ))}

      <button
        className="mt-4 w-full bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg shadow hover:scale-105 transition"
        onClick={() => setShowModal(false)}
      >
        Close
      </button>

    </div>
  </div>
)}
      </div>

    </div>
    </div>
    
  </div>
  
)
}