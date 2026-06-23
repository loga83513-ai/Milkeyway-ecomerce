"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminTickets() {
  const [tickets, setTickets] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchTickets();
  }, []);
const updateStatus = async (id: number, status: string) => {
  try {
    await fetch(`http://localhost:5000/api/tickets/update/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    fetchTickets(); // refresh
  } catch (err) {
    console.error(err);
  }
};
  const fetchTickets = async () => {
    const res = await fetch(
      "http://localhost:5000/api/tickets/admin/all"
    );
    const data = await res.json();
    setTickets(Array.isArray(data.data) ? data.data : []);
  };

   return (
    <div className="p-6 space-y-4">

      {/* HEADER */}
      <h2 className="text-2xl font-bold text-[#9f2089] mb-4">
        Admin Tickets
      </h2>

      {/* TABLE CARD */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">

            {/* HEADER */}
            <thead className="bg-[#9f2089] text-white">
              <tr>
                <th className="p-3 text-left">S.No</th>
                <th className="p-3 text-left">User ID</th>
                <th className="p-3 text-left">Subject</th>
                <th className="p-3 text-left">Message</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Approve Date</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>

            {/* BODY */}
            <tbody>
              {tickets.map((t, i) => (
                <tr
                  key={t.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3">{i + 1}</td>

                  <td className="p-3">{t.user_id}</td>

                  <td className="p-3 font-medium">
                    {t.subject}
                  </td>

                  {/* MESSAGE (CLAMP) */}
                  <td className="p-3 max-w-[250px]">
                    <p className="line-clamp-2 text-gray-700">
                      {t.message}
                    </p>
                  </td>

                  {/* STATUS */}
                  <td className="p-3">
                    <select
                      value={t.status || "pending"}
                      onChange={(e) =>
                        updateStatus(t.id, e.target.value)
                      }
                      className={`px-2 py-1 rounded text-xs border ${
                        t.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : t.status === "processing"
                          ? "bg-blue-100 text-blue-700"
                          : t.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                      <option value="customer reply">
                        Customer Reply
                      </option>
                    </select>
                  </td>

                  {/* DATE */}
                  <td className="p-3 text-xs text-gray-500">
                    {new Date(t.created_at).toLocaleDateString()}
                  </td>

                  {/* APPROVE DATE */}
                  <td className="p-3 text-xs text-gray-500">
                    {t.approve_date
                      ? new Date(t.approve_date).toLocaleDateString()
                      : "-"}
                  </td>

                  {/* ACTION */}
                  <td className="p-3">
                    <button
                      onClick={() =>
                        router.push(`/admin/tickets/chat/${t.id}`)
                      }
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}