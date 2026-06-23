"use client";

import { useEffect, useState } from "react";

export default function WithdrawHistoryPage() {
  const [data, setData] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, [statusFilter]);

 const fetchData = async () => {
  try {
    // ✅ 1. Get settings
    const settingsRes = await fetch("http://localhost:5000/api/admin/settings");
    const settings = await settingsRes.json();

    // ✅ 2. Get withdraw data
    const res = await fetch("http://localhost:5000/api/withdraw/all");
    const d = await res.json();

    let filtered = Array.isArray(d) ? d : [];

    // ✅ 3. CALCULATE VALUES
   const updated = filtered.map((r: any) => {
  const amount = Number(r.amount) || 0;
  const tdsPercent = Number(settings.tds_percent) || 0;
  const adminCharge = Number(settings.admin_charge) || 0;

  const tds = (amount * tdsPercent) / 100;
  const net = amount - tds - adminCharge;
   // 🔥 PAGINATION
  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);


  return {
    ...r,
    amount,
    tds,
    admin_charge: adminCharge,
    net_amount: net,
  };
});

    // ✅ 4. FILTER AFTER CALCULATION
    if (statusFilter !== "all") {
      filtered = updated.filter((item: any) => item.status === statusFilter);
    } else {
      filtered = updated;
    }

    setData(filtered);
    setPage(1);
  } catch (err) {
    console.error(err);
    setData([]);
  }
};

  const updateStatus = async (id: number, status: string) => {
  await fetch(`http://localhost:5000/api/withdraw/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  // ✅ UI instant update
  setData((prev) =>
    prev.map((item) =>
      item.id === id ? { ...item, status } : item
    )
  );
};

  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="w-full px-2 md:px-4">

      {/* 🔥 DROPDOWN FILTER */}
      <div className="flex justify-end mb-4 ">
  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="px-3 py-1.5 text-sm border border-[#f3c6ec] rounded-md bg-[#fdf2f8] text-[#9f2089] shadow-sm focus:outline-none focus:ring-1 focus:ring-[#9f2089]"
  >
    <option value="all">All</option>
    <option value="pending">Pending</option>
    <option value="approved">Approved</option>
    <option value="rejected">Rejected</option>
  </select>
</div>

      {/* TITLE */}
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
              <th className="p-3 text-left">Ref ID</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">TDS</th>
              <th className="p-3 text-left">Admin</th>
              <th className="p-3 text-left">Net</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((r, i) => (
                <tr key={r.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{start + i + 1}</td>

                  <td className="p-3">
  <div className="font-medium">{r.name}</div>
  <div className="text-xs text-gray-500">{r.ref_id}</div>
</td>

                  <td className="p-3 text-red-600 font-semibold">
                    ₹{r.amount}
                  </td>

                  <td className="p-3 text-yellow-600">
  ₹{r.tds?.toFixed(2)}
</td>

<td className="p-3">
  ₹{r.admin_charge?.toFixed(2)}
</td>

<td className="p-3 text-green-600 font-bold">
  ₹{r.net_amount?.toFixed(2)}
</td>

                  {/* STATUS */}
                  <td className="p-3">
  <select
    value={r.status}
    onChange={(e) => updateStatus(r.id, e.target.value)}
    className={`px-2 py-1 text-xs rounded border focus:outline-none
      ${
        r.status === "pending"
          ? "bg-yellow-100 text-yellow-700 border-yellow-300"
          : r.status === "approved"
          ? "bg-green-100 text-green-700 border-green-300"
          : "bg-red-100 text-red-700 border-red-300"
      }
    `}
  >
    <option value="pending">Pending</option>
    <option value="approved">Approved</option>
    <option value="rejected">Rejected</option>
  </select>
</td>

                  {/* ACTION */}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center p-6 text-gray-400">
                  No withdraw data 😐
                </td>
              </tr>
            )}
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