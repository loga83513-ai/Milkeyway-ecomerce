"use client";

import { useEffect, useState } from "react";

export default function InternalTransferList() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/transaction/internal-history");
      const d = await res.json();
      setData(Array.isArray(d) ? d : []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 PAGINATION
  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
<div className="p-6 space-y-4">

    {/* 🔥 TITLE */}
    <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
      Internal Transfer List
    </h2>

    {loading ? (
      <p className="text-gray-500">Loading...</p>
    ) : (
      <>
        {/* 🔥 TABLE BOX (same like fund request) */}
        <div className="bg-white border rounded-xl shadow-sm overflow-x-auto">

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">

              <thead className="bg-[#9f2089] text-white">
              <tr>
                <th className="p-3 text-left">S.No</th>
                <th className="p-3 text-left">User ID</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Date</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((item, i) => (
                  <tr
                    key={item.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-3">
                      {start + i + 1}
                    </td>

                    <td className="p-3 font-medium">
                      {item.user_id}
                    </td>

                    <td className="p-3">
                      {item.name || "-"}
                    </td>

                    <td className="p-3 font-semibold text-green-600">
                      ₹{item.amount}
                    </td>

                    <td className="p-3">
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          item.status === "success"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status === "success"
                          ? "Success"
                          : "Failed"}
                      </span>
                    </td>

                    <td className="p-3 text-xs text-gray-500">
                      {new Date(item.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center p-6 text-gray-400"
                  >
                    No Transactions 😐
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
        </div>

        {/* 🔥 PAGINATION */}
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
    disabled={page === totalPages || totalPages === 0}
    onClick={() => setPage((p) => p + 1)}
    className={`px-3 py-1 border rounded ${
      page === totalPages || totalPages === 0
        ? "opacity-50 cursor-not-allowed"
        : "hover:bg-gray-100"
    }`}
  >
    Next
  </button>

</div>
       
      </>
    )}
  </div>
);
}