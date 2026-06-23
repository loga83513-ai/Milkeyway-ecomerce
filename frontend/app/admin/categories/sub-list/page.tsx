"use client"

import { useEffect, useState } from "react"

export default function SubcategoryListPage() {

  const [subs, setSubs] = useState<any[]>([])
  const [editing, setEditing] = useState<any>(null)
  const [editName, setEditName] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const limit = 10

  // ✅ FETCH
  const fetchSubs = () => {
    fetch("http://localhost:5000/api/categories/subcategories")
      .then(res => res.json())
      .then(data => setSubs(data))
      .catch(err => console.error("❌ Fetch error:", err))
  }

  useEffect(() => {
    fetchSubs()
  }, [])

  // ✅ SEARCH
const filtered = subs.filter(sub =>
  (sub.subcategory_name || "")
    .toLowerCase()
    .includes(search.toLowerCase())
)
  // ✅ PAGINATION
  const start = (page - 1) * limit
  const paginated = filtered.slice(start, start + limit)

  return (
    <div className="p-6 space-y-4">

      <h1 className="text-xl font-bold">Subcategory List</h1>

      {/* 🔍 SEARCH */}
      <input
        placeholder="Type to Search"
        className="border p-2 w-full max-w-sm"
        // onChange={(e) => setSearch(e.target.value)}
        onChange={(e) => {
  setSearch(e.target.value)
  setPage(1) // 🔥 IMPORTANT
}}
      />

      {/* TABLE */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">S.NO</th>
            <th className="p-2 border">Subcategory</th>
            <th className="p-2 border">Category ID</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {paginated.map((sub, i) => (
            <tr key={sub.subcategory_id}>
              
              <td className="border p-2">{start + i + 1}</td>

              <td className="border p-2">
                {sub.subcategory_name}
              </td>

              <td className="border p-2">
                {sub.category_id}
              </td>

              <td className="border p-2 space-x-2">

                {/* EDIT */}
                <button
                  onClick={() => {
                    setEditing(sub)
                    setEditName(sub.subcategory_name)
                  }}
                  className="text-blue-500"
                >
                  Edit
                </button>

                {/* DELETE */}
                <button
                  onClick={async () => {
                    await fetch(
                      `http://localhost:5000/api/categories/sub/${sub.subcategory_id}`,
                      { method: "DELETE" }
                    )
                    fetchSubs()
                  }}
                  className="text-red-500"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}
        </tbody>
      </table>

      {/* 🔢 PAGINATION */}
      <div className="flex gap-2 mt-4">
        {[...Array(Math.ceil(filtered.length / limit))].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            
            className={`px-3 py-1 border ${
              page === i + 1 ? "bg-green-500 text-white" : ""
            }`}
          >
            
            {i + 1}
          </button>
        ))}
      </div>

      {/* ✏️ EDIT MODAL */}
      {editing && (
       <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
         <div className="bg-white p-6 rounded w-96 space-y-4 relative z-50">

            <h2 className="font-bold text-lg">Edit Subcategory</h2>

            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="border p-2 w-full"
            />

            <div className="flex justify-end gap-2">
              <button onClick={() => setEditing(null)}>Cancel</button>

              <button
                onClick={async () => {
                  await fetch(
                    `http://localhost:5000/api/categories/sub/${editing.subcategory_id}`,
                    {
                      method: "PUT",
                      headers: {
                        "Content-Type": "application/json"
                      },
                      body: JSON.stringify({ name: editName })
                    }
                  )

                  setEditing(null)
                  fetchSubs()
                }}
                className="bg-green-500 text-white px-3 py-1"
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}