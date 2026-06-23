"use client"

import { useState } from "react"

export default function AddCategoryPage() {
  const [name, setName] = useState("")
  const [image, setImage] = useState<File | null>(null)

  const handleSubmit = async () => {
    const formData = new FormData()
    formData.append("name", name)

    if (image) formData.append("image", image)

    await fetch("http://localhost:5000/api/categories/add", {
      method: "POST",
      body: formData
    })

    alert("Category Added ✅")
    setName("")
    setImage(null)
  }

  return (
    <div className="p-6 max-w-xl">

      <h1 className="text-xl font-bold mb-4">Add Category</h1>

      <input
        placeholder="Category Name"
        className="border p-2 w-full mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="file"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
        className="mb-3"
      />

      <button
        onClick={handleSubmit}
        className="bg-[#9f2089] text-white px-4 py-2 rounded"
      >
        Add Category
      </button>

    </div>
  )
}