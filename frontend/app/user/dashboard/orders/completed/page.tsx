"use client";

import { useEffect, useMemo, useState } from "react";

export default function CompletedOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ordersPerPage = 10;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const res = await fetch(
      `http://localhost:5000/api/orders/user/${user.id}/completed`
    );

    const data = await res.json();
    setOrders(Array.isArray(data) ? data : []);
  };

  const totalPages = Math.max(1, Math.ceil(orders.length / ordersPerPage));

  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * ordersPerPage;
    return orders.slice(start, start + ordersPerPage);
  }, [orders, currentPage]);

  return (
     <div className="pt-6 px-4 w-full overflow-x-hidden">

      {/* 🔥 CENTER CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 py-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-[#9f2089]">
            Completed Orders
          </h1>

          <div className="bg-white px-4 py-2 rounded-lg shadow text-sm font-medium">
            Total Orders: {orders.length}
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">

              <thead className="bg-[#9f2089] text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Order ID</th>
                  <th className="px-4 py-3 text-left">Product</th>
                  <th className="px-4 py-3 text-left">Image</th>
                  <th className="px-4 py-3 text-left">Qty</th>
                  <th className="px-4 py-3 text-left">Price</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Date</th>
                </tr>
              </thead>

              <tbody>
                {paginatedOrders.length > 0 ? (
                  paginatedOrders.map((order: any, index: number) => (
                    <tr key={index} className="border-b hover:bg-pink-50">

                      <td className="px-4 py-3 font-semibold">
                        #{order.order_id}
                      </td>

                      <td className="px-4 py-3">{order.product_name}</td>

                      <td className="px-4 py-3">
                        <img
                          src={
                            order.image_url
                              ? `http://localhost:5000/uploads/${order.image_url}`
                              : "/placeholder.png"
                          }
                          className="w-12 h-12 object-cover rounded border"
                        />
                      </td>

                      <td className="px-4 py-3">{order.quantity}</td>

                      <td className="px-4 py-3 font-semibold">
                        ₹{order.price}
                      </td>

                      <td className="px-4 py-3">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                          {order.order_status}
                        </span>
                      </td>

                      <td className="px-4 py-3 text-gray-500">
                        {new Date(order.created_at).toLocaleDateString()}
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="text-center py-10 text-gray-400">
                      No Completed orders found
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center items-center gap-3 mt-6">

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className={`px-3 py-1 border rounded ${
              currentPage === 1
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-gray-100"
            }`}
          >
            Prev
          </button>

          <span className="text-sm font-medium">
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className={`px-3 py-1 border rounded ${
              currentPage === totalPages
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-gray-100"
            }`}
          >
            Next
          </button>

        </div>

      </div>
    </div>
  );
}