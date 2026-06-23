"use client";

import { useEffect, useState } from "react";

export default function PurchasePairPage() {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user?.id) return;

    const res = await fetch(
      `http://localhost:5000/api/pairs/purchase/${user.id}`
    );

    const d = await res.json();

    setData(Array.isArray(d) ? d : []);
  } catch (err) {
    console.error(err);
    setData([]);
  }
};

  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="w-full px-2 md:px-4">

       
          <h2 className="text-2xl font-bold text-[#9f2089] mb-4">
        Repurchase Income
      </h2>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">

              <thead className="bg-[#9f2089] text-white">
            <tr>
              <th className="p-2">S.NO</th>
              <th className="p-2">Left</th>
              <th className="p-2">Right</th>
              <th className="p-2">Pairs</th>
              <th className="p-2">Eligible</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((r, i) => (
              <tr key={r.id} className="border-t text-center">

                <td className="p-2">{start + i + 1}</td>
                <td className="p-2">{r.PL}</td>
                <td className="p-2">{r.PR}</td>
                <td className="p-2">{r.pairs}</td>

                <td className="p-2">
                  <span className="px-2 py-1 bg-purple-100 text-xs rounded">
                    {r.eligible_pair}
                  </span>
                </td>

                <td className="p-2 text-green-600">
                  ₹ {r.amount}
                </td>

                <td className="p-2 text-xs">
                  {new Date(r.created_at).toLocaleDateString()}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-4 gap-2 text-sm">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>

        <span className="px-2">
          {page} / {totalPages}
        </span>

        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>

    </div>
   
  );
}