"use client";

import { useEffect, useState } from "react";

export default function ActivationPair() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/pairs/activation"); 
    const d = await res.json();
    console.log("ACTIVATION DATA:", d);
    console.log("DATA:", d);
    setData(Array.isArray(d) ? d : []);
  };
  

  return (
    <div className="p-6">

      <h2 className="text-xl font-semibold mb-4">
        Activation Pair
      </h2>

      <div className="bg-white border rounded-xl shadow-sm overflow-x-auto">

        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-left">AL</th>
              <th className="p-3 text-left">AR</th>
              <th className="p-3 text-left">Pairs</th>
              <th className="p-3 text-left">Eligible</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {data.map((r) => (
              <tr key={r.id} className="border-t hover:bg-gray-50 transition">

                <td className="p-3">#{r.id}</td>

                {/* ✅ USER FORMAT (same as fund style) */}
                <td className="p-3">
                  <div className="font-medium">{r.username}</div>
                  <div className="text-xs text-gray-500">
                    ID: {r.user_id}
                  </div>
                </td>

                <td className="p-3">{r.AL}</td>
                <td className="p-3">{r.AR}</td>

                <td className="p-3 font-medium">{r.pairs}</td>

                <td className="p-3">
                  <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">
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
      </div>
    </div>
  );
}