"use client";

import { useEffect, useState } from "react";

export default function AdminWithdraw() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/withdraw/admin/all");
      const d = await res.json();
      setData(Array.isArray(d) ? d : []);
    } catch (err) {
      console.error("Admin Fetch Error:", err);
      setData([]);
    }
  };

  const updateStatus = async (id: number, status: string) => {
    await fetch(`http://localhost:5000/api/withdraw/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    fetchData();
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* HEADER */}
      <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
        Withdraw Requests
      </h2>

      {/* TABLE CARD */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">

              <thead className="bg-[#9f2089] text-white">
            <tr>
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">User ID</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>
            {data.map((r, i) => (
              <tr
                key={r.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-3 font-medium">{i + 1}</td>

                <td className="p-3">{r.user_id}</td>

                <td className="p-3 font-semibold text-gray-800">
                  ₹ {r.amount}
                </td>

                {/* STATUS */}
                <td className="p-3">
                  <select
                    value={r.status}
                    onChange={(e) =>
                      updateStatus(r.id, e.target.value)
                    }
                    className={`px-2 py-1 rounded text-xs border outline-none
                      ${
                        r.status === "pending"
                          ? "bg-yellow-100 text-yellow-700 border-yellow-300"
                          : r.status === "approved"
                          ? "bg-green-100 text-green-700 border-green-300"
                          : "bg-red-100 text-red-700 border-red-300"
                      }
                    `}
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>

                {/* DATE */}
                <td className="p-3 text-gray-500">
                  {new Date(r.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>

        </table>

        {/* EMPTY STATE */}
        {data.length === 0 && (
          <p className="text-center p-6 text-gray-400">
            No requests found ❌
          </p>
        )}
      </div>
    </div>
    </div>
  );
}