"use client";

import { useEffect, useState, useMemo } from "react";

export default function CompletedPayout() {
  const [data, setData] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const RECORDS_PER_PAGE = 10;

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (userId) {
      fetch(`http://localhost:5000/api/withdraw/user/${userId}`)
        .then((res) => res.json())
        .then((d) => {
          // ✅ ONLY APPROVED DATA (unchanged logic)
          const completed = d.filter((r: any) => r.status === "approved");
          setData(completed);
        })
        .catch((err) => {
          console.error("Fetch Error:", err);
          setData([]);
        });
    }
  }, []);

  // ✅ PAGINATION LOGIC
  const totalPages = Math.max(1, Math.ceil(data.length / RECORDS_PER_PAGE));

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * RECORDS_PER_PAGE;
    return data.slice(start, start + RECORDS_PER_PAGE);
  }, [data, currentPage]);

  return (
    <div className="p-6">

      {/* 🔥 TITLE */}
      <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
        Completed Payout
      </h2>

      {/* 🔥 TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">

            <thead className="bg-[#9f2089] text-white">
              <tr>
                <th className="p-3 text-center w-[60px]">#</th>
                <th className="p-3 text-center">Amount</th>
                <th className="p-3 text-center">TDS</th>
                <th className="p-3 text-center">Admin</th>
                <th className="p-3 text-center">Final</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Date</th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.map((r, i) => (
                <tr key={r.id} className="border-t hover:bg-gray-50">

                  {/* ✅ S.NO FIX */}
                  <td className="p-3 text-center">
                    {(currentPage - 1) * RECORDS_PER_PAGE + i + 1}
                  </td>

                  <td className="p-3 text-center font-medium">
                    ₹ {r.amount}
                  </td>

                  <td className="p-3 text-center text-red-500">
                    ₹ {r.tds?.toFixed(2)}
                  </td>

                  <td className="p-3 text-center text-orange-500">
                    ₹ {r.adminCharge}
                  </td>

                  <td className="p-3 text-center font-semibold text-green-600">
                    ₹ {r.total_amount?.toFixed(2)}
                  </td>

                  <td className="p-3 text-center">
                    <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-700">
                      Approved
                    </span>
                  </td>

                  <td className="p-3 text-center">
                    {new Date(r.created_at).toLocaleDateString()}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

          {/* EMPTY */}
          {data.length === 0 && (
            <p className="text-center p-6 text-gray-400">
              No completed payouts ❌
            </p>
          )}
        </div>
      </div>

      {/* 🔥 PAGINATION (OUTSIDE BOX) */}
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
  );
}