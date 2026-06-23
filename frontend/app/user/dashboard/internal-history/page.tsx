"use client";

import { useEffect, useState } from "react";

export default function InternalHistoryPage() {
  const [data, setData] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (!id) return;

    setUserId(id);

    fetch(`http://localhost:5000/api/wallet/transactions/${id}`)
      .then((res) => res.json())
     .then((res) => {
  console.log("API:", res);

  if (Array.isArray(res)) {
    setData(res);
  } else if (Array.isArray(res.data)) {
    setData(res.data);
  } else {
    setData([]);
  }
})
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <h1 className="text-2xl font-bold mb-4 text-[#9f2089]">
        Internal Transfer History
      </h1>

      <div className="bg-white shadow rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm text-left">

          <thead className="bg-[#9f2089] text-white">
            <tr>
              <th className="px-4 py-2">User ID</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Date & Time</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center p-4">
                  No Transactions
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="px-4 py-2">{item.user_id}</td>

                  <td className="px-4 py-2 font-semibold text-green-600">
                    ₹{item.amount}
                  </td>

                  <td className="px-4 py-2">
                    {item.status === "success" ? (
                      <span className="text-green-600">Success</span>
                    ) : (
                      <span className="text-red-600">Failed</span>
                    )}
                  </td>

                  <td className="px-4 py-2">
                    {new Date(item.created_at).toLocaleString()}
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