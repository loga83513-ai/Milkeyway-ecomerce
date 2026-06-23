"use client";

import { useEffect, useState } from "react";

export default function FundHistory() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const res = await fetch(
      `http://localhost:5000/api/fund/user/${user.id}`
    );
    const d = await res.json();
    setData(Array.isArray(d) ? d : []);
  };

  return (
    <div className="p-4 md:p-6">

      {/* HEADER */}
      <h2 className="text-xl font-semibold mb-4">
        Fund Request History
      </h2>

      {/* TABLE CARD */}
      <div className="bg-white border rounded-xl shadow-sm overflow-x-auto">

        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Mode</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Txn ID</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-500">
                  No Requests Found
                </td>
              </tr>
            ) : (
              data.map((r) => (
                <tr
                  key={r.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3 font-medium">#{r.id}</td>

                  <td className="p-3">
                    <span className="px-2 py-1 text-xs rounded bg-gray-200">
                      {r.payment_mode}
                    </span>
                  </td>

                  <td className="p-3 font-semibold">
                    ₹ {r.amount}
                  </td>

                  <td className="p-3">{r.txn_id}</td>

                  {/* STATUS BADGE */}
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        r.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : r.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}