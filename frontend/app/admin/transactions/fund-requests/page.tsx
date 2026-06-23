"use client";

import { useEffect, useState } from "react";

export default function AdminFundRequests() {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/fund/admin/all");
    const d = await res.json();
    setData(Array.isArray(d) ? d : []);
  };
const updateStatus = async (id: number, status: string) => {
  const res = await fetch(`http://localhost:5000/api/fund/update/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    alert("Update failed");
    return;
  }

  fetchData(); // ✅ MUST
};
// 🔥 PAGINATION
  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
        Fund Requests
      </h2>

      <div className="bg-white border rounded-xl shadow-sm overflow-x-auto">

        <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">

              <thead className="bg-[#9f2089] text-white">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-left">Mode</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Txn ID</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            
            {paginatedData.map((r, i) => (
              <tr
                key={r.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-3">#{r.id}</td>

                <td className="p-3">{r.user_id}</td>

                <td className="p-3">
                  <span className="px-2 py-1 text-xs rounded bg-gray-200">
                    {r.payment_mode}
                  </span>
                </td>

                <td className="p-3 font-medium">
                  ₹ {r.amount}
                </td>

                <td className="p-3">{r.txn_id}</td>

                <td className="p-3">
                  {r.date} <br />
                  <span className="text-xs text-gray-500">
                    {r.time}
                  </span>
                </td>

                {/* 🔥 STATUS DROPDOWN */}
                <td className="p-3">
                  <select
                    value={r.status}
                    onChange={(e) =>
                      updateStatus(r.id, e.target.value)
                    }
                    className={`px-2 py-1 rounded text-xs border ${
                      r.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : r.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
     {/* 🔥 PAGINATION */}
<div className="flex justify-center items-center gap-3 mt-6">

  <button
    disabled={page === 1}
    onClick={() => setPage((p) => p - 1)}
    className={`px-3 py-1 border rounded ${
      page === 1
        ? "opacity-50 cursor-not-allowed"
        : "hover:bg-gray-100"
    }`}
  >
    Prev
  </button>

  <span className="text-sm font-medium">
    Page {page} of {Math.max(1, totalPages)}
  </span>

  <button
    disabled={page === totalPages || totalPages === 0}
    onClick={() => setPage((p) => p + 1)}
    className={`px-3 py-1 border rounded ${
      page === totalPages || totalPages === 0
        ? "opacity-50 cursor-not-allowed"
        : "hover:bg-gray-100"
    }`}
  >
    Next
  </button>

</div>
    </div>
  );
}