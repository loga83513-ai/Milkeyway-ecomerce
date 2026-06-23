"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ReceiveHistory() {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const router = useRouter();

  const itemsPerPage = 10;

  const userId =
    typeof window !== "undefined"
      ? localStorage.getItem("userId")
      : null;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(
      `http://localhost:5000/api/transaction/received/${userId}`
    );
    const d = await res.json();

    setData(Array.isArray(d) ? d : []);
  };

  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);

  return (
    <div className="p-4">

      {/* 🔙 BACK */}
      <button
        onClick={() => router.push("/user/dashboard/transaction/transfer")}
        className="mb-4 text-sm text-[#9f2089]"
      >
        ← Back
      </button>

      <h2 className="text-lg font-semibold mb-4">📥 Receive History</h2>

      <div className="overflow-x-auto border rounded">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">S.No</th>
              <th className="p-3">Sender Name</th>
              <th className="p-3">USER ID</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((tx, i) => (
              <tr key={i} className="border-t">
                <td className="p-3">{start + i + 1}</td>
                <td className="p-3">{tx.sender_name}</td>
                <td className="p-3">{tx.sender_ref}</td>
                <td className="p-3 text-green-600">+ ₹{tx.amount}</td>
                <td className="p-3">
                  {new Date(tx.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}