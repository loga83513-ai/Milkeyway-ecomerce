"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ViewTickets() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [tickets, setTickets] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    let u = null;

    try {
      u = JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      u = null;
    }

    if (u) {
      setUser(u);
      fetchTickets(u.id);
    }
  }, []);

  const fetchTickets = async (userId: number) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/tickets/user/${userId}`
      );
      const data = await res.json();

      setTickets(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      console.error(err);
      setTickets([]);
    }
  };

  const filtered = tickets.filter((t) => {
    const s = search.toLowerCase();
    return (
      t.subject?.toLowerCase().includes(s) ||
      t.message?.toLowerCase().includes(s)
    );
  });

  const indexOfLast = currentPage * itemsPerPage;
  const currentTickets = filtered.slice(
    indexOfLast - itemsPerPage,
    indexOfLast
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <div className="pt-6 px-4 w-full overflow-x-hidden">

     <h2 className="text-2xl font-bold text-[#9f2089]">Tickets List</h2>

      {/* SEARCH */}
       <div className="mb-4">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
        className="w-full max-w-sm border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9f2089]"
      />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-10 text-gray-500 border">
          No data available
        </div>
      ) : (
        <>
          <table className="w-full border text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 border">S.No</th>
                <th className="p-2 border">Subject</th>
                <th className="p-2 border">Message</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Approve Date</th>
                <th className="p-2 border">View</th>
              </tr>
            </thead>

            <tbody>
              {currentTickets.map((t, i) => (
                <tr key={t.id}>
                  <td className="p-2 border">
                    {(currentPage - 1) * itemsPerPage + i + 1}
                  </td>

                  <td className="p-2 border">{t.subject}</td>

                  {/* ✅ FIRST MESSAGE ONLY */}
                  <td className="p-2 border">{t.message}</td>

                  <td className="p-2 border">{t.status}</td>

                  <td className="p-2 border">
                    {new Date(t.created_at).toLocaleDateString()}
                  </td>

                  <td className="p-2 border">
                    {t.approve_date
                      ? new Date(t.approve_date).toLocaleDateString()
                      : "-"}
                  </td>

                  {/* ✅ VIEW LINK */}
                  <td className="p-2 border text-blue-600 cursor-pointer">
                    <span
                      onClick={() =>
                        router.push(
                          `/user/dashboard/support/chat/${t.id}`
                        )
                      }
                    >
                      View
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* PAGINATION */}
          <div className="flex justify-between mt-3">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              Prev
            </button>

            <span>
              {currentPage} / {totalPages || 1}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}