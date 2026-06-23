"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

export default function AdminCategoryPage() {

  const [categories, setCategories] = useState<any[]>([])
  const [newCategory, setNewCategory] = useState("")
  const [newSub, setNewSub] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [editingCat, setEditingCat] = useState<any>(null)
const [editName, setEditName] = useState("")
const [editImage, setEditImage] = useState<File | null>(null)
const [categoryImage, setCategoryImage] = useState<File | null>(null)

  // ✅ FETCH
 const fetchCategories = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/categories")

    if (!res.ok) throw new Error("API failed")

    const data = await res.json()
    setCategories(data)

  } catch (err) {
    console.error("❌ FETCH ERROR:", err)
    toast.error("Backend not connected ❌")
  }
}
  useEffect(() => {
    fetchCategories()
  }, [])

  // ✅ ADD CATEGORY
  const handleAddCategory = async () => {
  if (!newCategory) return toast.error("Enter category")

  const formData = new FormData()
  formData.append("name", newCategory)

  if (categoryImage) {
    formData.append("image", categoryImage)
  }

  await fetch("http://localhost:5000/api/categories/add", {
    method: "POST",
    body: formData
  })

  toast.success("Category added ✅")
  setNewCategory("")
  setCategoryImage(null)
  fetchCategories()
}

  // ✅ ADD SUBCATEGORY
const handleAddSub = async () => {
  if (!newSub || !selectedCategory) {
    return toast.error("Select category + enter subcategory")
  }

  const cat = categories.find(
    c => String(c.category_id) === selectedCategory
  )

  await fetch("http://localhost:5000/api/categories/add-sub", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      category_id: cat.category_id,   // ✅ FIXED
      name: newSub
    })
  })

  toast.success("Subcategory added ✅")
  setNewSub("")
  fetchCategories()
}
  const handleDeleteCategory = async (id: number) => {
  await fetch(`http://localhost:5000/api/categories/${id}`, {
    method: "DELETE"
  })

  toast.success("Category deleted ❌")
  fetchCategories()
}
const handleDeleteSub = async (id: number) => {
  await fetch(`http://localhost:5000/api/categories/sub/${id}`, {
    method: "DELETE"
  })

  toast.success("Subcategory deleted ❌")
  fetchCategories()
}
const handleUpdateCategory = async () => {
  if (!editName) return toast.error("Enter name")

  const formData = new FormData()
  formData.append("name", editName)

  if (editImage) {
    formData.append("image", editImage)
  }

  await fetch(`http://localhost:5000/api/categories/${editingCat.category_id}`, {
    method: "PUT",
    body: formData
  })

  toast.success("Updated ✅")
  setEditingCat(null)
  fetchCategories()
}

return (
  <div className="p-6 space-y-6">

    <h1 className="text-2xl font-bold">Category Management</h1>

    {/* Add Category */}
    <Card>
      <CardHeader>
        <CardTitle>Add Category</CardTitle>
      </CardHeader>
      <CardContent className="flex gap-3">
        <Input
          placeholder="New Category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />
        <Input
  type="file"
  onChange={(e) => setCategoryImage(e.target.files?.[0] || null)}
/>
        <Button onClick={handleAddCategory}>Add</Button>
      </CardContent>
    </Card>

    {/* Add Subcategory */}
    <Card>
      <CardHeader>
        <CardTitle>Add Subcategory</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">

        <select
          className="w-full border p-2 rounded"
          onChange={(e) => setSelectedCategory(e.target.value)}
          value={selectedCategory}
        >
          <option value="">Select Category</option>

          {categories.map((cat) => (
            <option
              key={cat.category_id}              // ✅ FIX
              value={cat.category_id}            // ✅ FIX
            >
              {cat.category_name}                // ✅ FIX
            </option>
          ))}
        </select>

        <Input
          placeholder="Subcategory Name"
          value={newSub}
          onChange={(e) => setNewSub(e.target.value)}
        />

        <Button onClick={handleAddSub}>Add Subcategory</Button>
      </CardContent>
    </Card>

    {/* View Categories */}
    <Card>
      <CardHeader>
        <CardTitle>All Categories</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">

        {categories.map((cat) => (
          <div key={cat.category_id} className="border p-3 rounded space-y-2">

            {/* CATEGORY ROW */}
            <div className="flex justify-between items-center">

              {/* LEFT SIDE (IMAGE + NAME) */}
              <div className="flex items-center gap-3">

                {cat.image && (
                  <img
  src={`http://localhost:5000${cat.image}`}
  className="w-12 h-12 object-cover"
/>
                )}

                <p className="font-semibold text-[#9f2089]">
                  {cat.category_name}
                </p>
              </div>

              {/* RIGHT BUTTONS */}
              <div className="flex gap-2">

                <button
                  onClick={() => {
                    setEditingCat(cat)
                    setEditName(cat.category_name)
                  }}
                  className="text-xs bg-blue-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDeleteCategory(cat.category_id)}
                  className="text-xs bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>

              </div>
            </div>

            {/* SUBCATEGORY */}
            <div className="flex flex-wrap gap-2">
              {cat.children?.map((sub: any) => (
                <div
                  key={sub.subcategory_id}     // ✅ FIX
                  className="flex items-center gap-2 bg-gray-100 px-2 py-1 rounded text-sm"
                >
                  <span>{sub.subcategory_name}</span>

                  <button
                    onClick={() => handleDeleteSub(sub.subcategory_id)}
                    className="text-red-500 text-xs"
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>

          </div>
        ))}

      </CardContent>
    </Card>

    {/* 🔥 EDIT MODAL (OUTSIDE MAP) */}
    {editingCat && (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
        <div className="bg-white p-6 rounded w-96 space-y-4">

          <h2 className="font-bold text-lg">Edit Category</h2>

          <Input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />

          <input
            type="file"
            onChange={(e) => setEditImage(e.target.files?.[0] || null)}
          />

          <div className="flex justify-end gap-2">
            <Button onClick={() => setEditingCat(null)}>Cancel</Button>

            <Button onClick={handleUpdateCategory}>
              Save
            </Button>
          </div>

        </div>
      </div>
    )}

  </div>
)
}