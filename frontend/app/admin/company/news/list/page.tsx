"use client";

import { useEffect, useState } from "react";

export default function NewsList() {
  const [data, setData] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/news");
    const d = await res.json();
    setData(Array.isArray(d) ? d : []);
  };
const updateNews = async (news: any) => {
  await fetch(`http://localhost:5000/api/news/${news.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(news),
  });

  setSelected(null);
  fetchData();
};
  const deleteNews = async (id: number) => {
    await fetch(`http://localhost:5000/api/news/${id}`, {
      method: "DELETE",
    });
    fetchData();
  };

  // 🔥 PAGINATION
  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="p-6 space-y-4">

      <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
        News History
      </h2>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">

            {/* HEADER */}
            <thead className="bg-[#9f2089] text-white">
            <tr>
              <th className="p-2">S.NO</th>
              <th className="p-2">Title</th>
              <th className="p-2">Content</th>
              <th className="p-2">Date</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {paginatedData.map((n, i) => (
              <tr key={n.id} className="border-t">

                <td className="p-2 text-center">
                  {start + i + 1}
                </td>

                <td className="p-2 font-medium">
                  {n.title}
                </td>

                {/* 🔥 CONTENT (2 LINE + VIEW MORE) */}
                <td className="p-2 max-w-[300px]">
                  <p className="line-clamp-2 text-gray-700">
                    {n.content}
                  </p>

                  {n.content.length > 100 && (
                    <span
                      onClick={() => setSelected(n)}
                      className="text-blue-500 cursor-pointer text-xs"
                    >
                      View More...
                    </span>
                  )}
                </td>

                <td className="p-2 text-center text-xs">
                  {new Date(n.created_at).toLocaleDateString()}
                </td>

                <td className="space-x-2">
  <button
    onClick={() => setSelected(n)}
    className="text-blue-500"
  >
    Edit
  </button>

  <button
    onClick={() => deleteNews(n.id)}
    className="text-red-500"
  >
    Delete
  </button>
</td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
      </div>

      {/* 🔥 PAGINATION */}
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
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>

      
{selected && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
    
    <div className="bg-white p-4 rounded w-96 space-y-3">

      {/* TITLE */}
      <input
        className="w-full border p-2 rounded"
        value={selected.title}
        onChange={(e) =>
          setSelected({ ...selected, title: e.target.value })
        }
        placeholder="Title"
      />

      {/* CONTENT */}
      <textarea
        className="w-full border p-2 rounded"
        rows={5}
        value={selected.content}
        onChange={(e) =>
          setSelected({ ...selected, content: e.target.value })
        }
        placeholder="Content"
      />

      {/* BUTTONS */}
      <div className="flex justify-end gap-2">

        <button
          onClick={() => setSelected(null)}
          className="px-3 py-1 bg-gray-300 rounded"
        >
          Cancel
        </button>

        <button
          onClick={() => updateNews(selected)}
          className="px-3 py-1 bg-green-600 text-white rounded"
        >
          Save
        </button>

      </div>

    </div>

  </div>
  
)}
    </div>
    
    
  );
}