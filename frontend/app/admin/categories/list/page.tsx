"use client"

import { useEffect, useState } from "react"

export default function CategoryListPage() {

  const [categories, setCategories] = useState<any[]>([])
  const [editing, setEditing] = useState<any>(null)
  const [editName, setEditName] = useState("")
  const [editImage, setEditImage] = useState<File | null>(null)

  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const limit = 5

  // ✅ FETCH
  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then(res => res.json())
      .then(data => setCategories(data))
  }, [])

  // ✅ SEARCH FILTER
 const filtered = categories.filter(cat =>
  (cat.category_name || "")
    .toLowerCase()
    .includes(search.toLowerCase())
)

  // ✅ PAGINATION
  const start = (page - 1) * limit
  const paginated = filtered.slice(start, start + limit)

  return (
    <div className="p-6">

      <h1 className="text-xl font-bold mb-4">Category List</h1>

      {/* 🔍 SEARCH */}
      <input
        placeholder="Type to Search"
        className="border p-2 mb-4 w-64"
       onChange={(e) => {
  setSearch(e.target.value)
  setPage(1) // 🔥 IMPORTANT
}}
      />

      {/* 📋 TABLE */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">S.NO</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {paginated.map((cat, i) => (
            <tr key={cat.category_id}>

              <td className="border p-2">
                {start + i + 1}
              </td>

              <td className="border p-2">
                {cat.category_name}
              </td>

              <td className="border p-2">
                <img
                  src={`http://localhost:5000${cat.image}`}
                  className="w-12 h-12 object-cover"
                />
              </td>

              <td className="border p-2 space-x-2">
                <button
                  onClick={() => {
                    setEditing(cat)
                    setEditName(cat.category_name)
                  }}
                  className="text-blue-500"
                >
                  Edit
                </button>

                <button
                  onClick={async () => {
                    await fetch(`http://localhost:5000/api/categories/${cat.category_id}`, {
                      method: "DELETE"
                    })
                    location.reload()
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
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96 space-y-4">

            <h2 className="font-bold text-lg">Edit Category</h2>

            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="border p-2 w-full"
            />

            <input
              type="file"
              onChange={(e) => setEditImage(e.target.files?.[0] || null)}
            />

            <div className="flex justify-end gap-2">
              <button onClick={() => setEditing(null)}>
                Cancel
              </button>

              <button
                onClick={async () => {
                  const formData = new FormData()
                  formData.append("name", editName)

                  if (editImage) {
                    formData.append("image", editImage)
                  }

                  await fetch(
                    `http://localhost:5000/api/categories/${editing.category_id}`,
                    {
                      method: "PUT",
                      body: formData
                    }
                  )

                  setEditing(null)
                  location.reload()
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