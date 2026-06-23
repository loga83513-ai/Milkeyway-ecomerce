"use client";

import { useEffect, useState } from "react";

export default function PayoutList() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // 🔥 CHANGE USER ID (dynamic later)
      const userId = localStorage.getItem("userId");

      const res = await fetch(
        `http://localhost:5000/api/user/payout/${userId}`
      );

      const d = await res.json();

      setData(Array.isArray(d) ? d : []);
    } catch (err) {
      console.error("FETCH ERROR:", err);
    }
  };

  return (
    <div className="p-6">

      <h2 className="text-xl font-semibold mb-4">
        My Payouts
      </h2>

      <div className="bg-white border rounded-xl shadow-sm overflow-x-auto">

        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Type</th>
              <th className="p-3 text-left">Left</th>
              <th className="p-3 text-left">Right</th>
              <th className="p-3 text-left">Pairs</th>
              <th className="p-3 text-left">Eligible</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {data.map((r) => (
              <tr key={r.id} className="border-t hover:bg-gray-50">

                <td className="p-3">#{r.id}</td>

                {/* TYPE */}
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      r.type === "purchase"
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {r.type}
                  </span>
                </td>

                {/* LEFT / RIGHT */}
                <td className="p-3">
                  {r.type === "purchase" ? r.PL : r.AL}
                </td>

                <td className="p-3">
                  {r.type === "purchase" ? r.PR : r.AR}
                </td>

                <td className="p-3 font-medium">{r.pairs}</td>

                <td className="p-3">
                  <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-700">
                    {r.eligible_pair}
                  </span>
                </td>

                <td className="p-3 font-semibold text-green-600">
                  ₹ {r.amount}
                </td>

                <td className="p-3">
                  {new Date(r.created_at).toLocaleDateString()}
                  <br />
                  <span className="text-xs text-gray-500">
                    {new Date(r.created_at).toLocaleTimeString()}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

        {data.length === 0 && (
          <p className="text-center py-6 text-gray-500">
            No payouts found
          </p>
        )}
      </div>
    </div>
  );
}