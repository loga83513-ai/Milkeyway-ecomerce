"use client";

import { useEffect, useState } from "react";

export default function WithdrawHistoryPage() {
  const [data, setData] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const RECORDS_PER_PAGE = 10;

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) return;

    fetch(`http://localhost:5000/api/withdraw/user/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error("API failed");
        return res.json();
      })
      .then((d) => {
        console.log("WITHDRAW DATA:", d);
        setData(d); // ✅ backend data direct use
      })
      .catch((err) => {
        console.error("Error:", err);
        setData([]);
      });
  }, []);

  // 🔥 PAGINATION
  const indexOfLast = currentPage * RECORDS_PER_PAGE;
  const indexOfFirst = indexOfLast - RECORDS_PER_PAGE;
  const currentRecords = data.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(data.length / RECORDS_PER_PAGE);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
        Withdraw History
      </h2>

      {/* TABLE */}
     <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">

              <thead className="bg-[#9f2089] text-white">
            <tr>
              <th className="p-3 text-left">S.No</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">TDS</th>
              <th className="p-3 text-left">Admin Charge</th>
              <th className="p-3 text-left">Net Amount</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            {currentRecords.map((r, i) => (
              <tr key={r.id} className="border-t hover:bg-gray-50">

                <td className="p-3">
                  {indexOfFirst + i + 1}
                </td>

                <td className="p-3 font-medium">
                  ₹ {r.amount}
                </td>

                {/* ✅ FIXED: show VALUE not % */}
                <td className="p-3">
                  ₹ {r.tds}
                </td>

                <td className="p-3">
                  ₹ {r.adminCharge}
                </td>

                <td className="p-3 font-bold text-green-600">
                  ₹ {r.total_amount}
                </td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs rounded ${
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

                <td className="p-3">
                  {new Date(r.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <p className="text-center p-4 text-gray-500">
            No withdraw history found ❌
          </p>
        )}
      </div>
      </div>

     {/* PAGINATION */}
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