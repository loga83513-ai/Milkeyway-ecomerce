"use client";

import { useEffect, useState } from "react";

export default function FundHistory() {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);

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
      `http://localhost:5000/api/transaction/fund-history/${userId}`
    );
    const d = await res.json();
    setData(Array.isArray(d) ? d : []);
  };

  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
 <div className="p-6 space-y-4">

    {/* 🔥 CENTER CONTAINER */}
    

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
          Fund History
        </h2>

        <div className="bg-white px-4 py-2 rounded-lg shadow text-sm font-medium">
          Total: {data.length}
        </div>
      </div>

      {/* TABLE CARD */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">


            {/* HEADER */}
            <thead className="bg-[#9f2089] text-white">
              <tr>
                <th className="px-4 py-3 text-left">S.No</th>
                <th className="px-4 py-3 text-left">Sender</th>
                <th className="px-4 py-3 text-left">Receiver</th>
                <th className="px-4 py-3 text-left">Amount</th>
                <th className="px-4 py-3 text-left">Date</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((tx, i) => (
                  <tr key={tx.id} className="border-b hover:bg-pink-50">

                    <td className="px-4 py-3">
                      {start + i + 1}
                    </td>

                    <td className="px-4 py-3">
                      {tx.sender_name || tx.from_user_id}
                    </td>

                    <td className="px-4 py-3">
                      {tx.receiver_name || tx.to_user_id}
                    </td>

                    <td className="px-4 py-3 text-green-600 font-semibold">
                      ₹ {tx.amount}
                    </td>

                    <td className="px-4 py-3 text-gray-500 text-sm">
                      {new Date(tx.created_at).toLocaleDateString()}
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-10 text-gray-400">
                    No fund history found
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
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className={`px-3 py-1 border rounded ${
            page === totalPages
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