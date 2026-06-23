"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SendHistory() {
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
      `http://localhost:5000/api/transaction/sent/${userId}`
    );
    const d = await res.json();
    setData(Array.isArray(d) ? d : []);
  };

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      {/* 🔙 BACK */}
      <button
        onClick={() => router.push("/user/dashboard/transaction/transfer")}
        className="mb-4 text-sm text-[#9f2089] font-medium"
      >
        ← Back
      </button>

      {/* 🔥 TITLE */}
      <h2 className="text-2xl font-bold text-[#9f2089] mb-4">
        Send History
      </h2>

      {/* 🔥 CARD */}
      <div className="w-full bg-white rounded-2xl shadow overflow-hidden">

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">

            <thead className="bg-[#9f2089] text-white">
              <tr>
                <th className="text-left px-4 py-3">S.No</th>
                <th className="text-left px-4 py-3">Receiver Name</th>
                <th className="text-left px-4 py-3">User ID</th>
                <th className="text-left px-4 py-3">Amount</th>
                <th className="text-left px-4 py-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((tx, i) => (
                  <tr
                    key={i}
                    className="border-b hover:bg-pink-50 transition"
                  >
                    <td className="px-4 py-3 font-medium">
                      {start + i + 1}
                    </td>

                    <td className="px-4 py-3">
                      {tx.receiver_name}
                    </td>

                    <td className="px-4 py-3 text-gray-600">
                      {tx.receiver_ref}
                    </td>

                    <td className="px-4 py-3 font-semibold text-red-600">
                      - ₹{Number(tx.amount).toFixed(2)}
                    </td>

                    <td className="px-4 py-3 text-gray-500">
                      {new Date(tx.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-10 text-gray-400"
                  >
                    No transactions found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

      {/* 🔥 PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-6">

          <button
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
            className="px-3 py-1 border rounded bg-white hover:bg-gray-100 disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-sm font-medium">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded bg-white hover:bg-gray-100 disabled:opacity-50"
          >
            Next
          </button>

        </div>
      )}

    </div>
  );
}