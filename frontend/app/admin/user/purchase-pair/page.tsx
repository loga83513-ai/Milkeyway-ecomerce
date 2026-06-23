"use client";

import { useEffect, useState } from "react";

export default function PurchasePairPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/pairs/purchase");
      const d = await res.json();
      setData(Array.isArray(d) ? d : []);
    } catch (err) {
      console.error(err);
    }
  };

  const runPair = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/pairs/run-purchase",
        {
          method: "POST",
        }
      );

      const d = await res.json();

      if (d.success) {
        alert("Purchase Pair Generated ✅");
        fetchData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
   // 🔥 PAGINATION
  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);


  return (
    <div className="w-full px-2 md:px-6">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
          Repurchase Pair
        </h2>

        {/* <button
          onClick={runPair}
          disabled={loading}
          className="px-4 py-2 bg-purple-600 text-white rounded"
        >
          {loading ? "Running..." : "Run Pair"}
        </button> */}
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[700px] text-sm">

              <thead className="bg-[#9f2089] text-white">
            <tr>
              <th className="p-2">S.NO</th>
              <th className="p-2">User</th>
              <th className="p-2">PL</th>
              <th className="p-2">PR</th>
              <th className="p-2">Pairs</th>
              <th className="p-2">Eligible</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>

          <tbody>
            {  paginatedData.map((r, i) => (
              <tr key={r.id} className="border-t">

                <td className="p-2">{i + 1}</td>

                <td className="p-2">
                  <div>{r.username || "-"}</div>
                  <div className="text-xs text-gray-500">
                    ID: {r.user_id}
                  </div>
                </td>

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
    </div>
  );
}