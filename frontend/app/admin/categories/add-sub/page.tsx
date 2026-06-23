"use client"

import { useEffect, useState } from "react"

export default function AddSubcategoryPage() {

  const [categories, setCategories] = useState<any[]>([])
  const [categoryId, setCategoryId] = useState("")
  const [name, setName] = useState("")

  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then(res => res.json())
      .then(data => setCategories(data))
  }, [])

  const handleSubmit = async () => {
    await fetch("http://localhost:5000/api/categories/add-sub", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        category_id: categoryId,
        name
      })
    })

    alert("Subcategory Added ✅")
    setName("")
  }

  return (
    <div className="p-6 max-w-xl">

      <h1 className="text-xl font-bold mb-4">Add Subcategory</h1>

      <select
        className="border p-2 w-full mb-3"
        onChange={(e) => setCategoryId(e.target.value)}
      >
        <option value="">Select Category</option>
        {categories.map(cat => (
          <option key={cat.category_id} value={cat.category_id}>
            {cat.category_name}
          </option>
        ))}
      </select>

      <input
        placeholder="Subcategory Name"
        className="border p-2 w-full mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="bg-[#9f2089] text-white px-4 py-2 rounded"
      >
        Add Subcategory
      </button>

    </div>
  )
}