"use client";

import { useEffect, useState } from "react";

export default function SendHistory() {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const userId = localStorage.getItem("userId");

    const res = await fetch(
      `http://localhost:5000/api/transaction/sent/${userId}`
    );

    const d = await res.json();
    setData(Array.isArray(d) ? d : []);
  };

  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="w-full px-2 md:px-4">

      {/* TITLE */}
      <h2 className="text-lg md:text-xl font-semibold mb-4">
        💸 Send History
      </h2>

      {/* TABLE WRAPPER */}
      <div className="w-full overflow-x-auto rounded-lg border shadow-sm">

        <table className="min-w-[700px] w-full text-sm">

          {/* HEADER */}
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 text-left">S.No</th>
              <th className="p-3 text-left">To User</th>
              <th className="p-3 text-left">Ref ID</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((tx, i) => (
                <tr
                  key={tx.id || i}
                  className="border-t hover:bg-gray-50 transition"
                >

                  <td className="p-3">
                    {start + i + 1}
                  </td>

                  <td className="p-3 font-medium text-gray-800">
                    {tx.receiver_name}
                  </td>

                  <td className="p-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                      {tx.receiver_ref}
                    </span>
                  </td>

                  <td className="p-3 text-red-600 font-semibold">
                    - ₹{tx.amount}
                  </td>

                  <td className="p-3 text-xs text-gray-500">
                    {new Date(tx.created_at).toLocaleString()}
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center p-6 text-gray-400">
                  No transactions found 😐
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center mt-4 gap-2 text-sm">

        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>

        <span className="px-2">
          {page} / {totalPages || 1}
        </span>

        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages || totalPages === 0}
        >
          Next
        </button>

      </div>

    </div>
  );
}