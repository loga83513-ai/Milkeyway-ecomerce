"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { SellerSidebar } from "@/components/seller/seller-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Trash2, Upload, Loader2 } from "lucide-react"
import { toast } from "sonner"

export default function AddProductSinglePage() {
  const { seller } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  // --- Dynamic Data States ---
  const [categories, setCategories] = useState<any[]>([])
  const [allSubcategories, setAllSubcategories] = useState<any[]>([])
  const [filteredSubcategories, setFilteredSubcategories] = useState<any[]>([])
  const [isLoadingData, setIsLoadingData] = useState(true)

  // --- States for Form ---
  const [formData, setFormData] = useState({
    product_name: "",
    description: "",
    category_id: "", 
    subcategory_id: "",
    brand: "",
    price: "",
    mrp: "",
    discount_percentage: "0",
    stock: "",
    sku: "",
    weight: "",
    weight_unit: "g",
    warehouse_location: "",
    tax: "0",
    gst: "0",
  cost_price: "",
  quantity: ""
  
  })

  const [variants, setVariants] = useState([])
  const [mainImages, setMainImages] = useState<File[]>([])

  // --- 1. Fetch Categories & Subcategories ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories
        const catRes = await fetch("http://localhost:5000/api/categories")
        if (!catRes.ok) throw new Error("Failed to fetch categories")
        const catData = await catRes.json()
        console.log("✅ CATEGORIES LOADED 👉", catData)
          console.log("FORM DATA UPDATED:", formData)
        setCategories(catData || [])

        // Fetch subcategories
        const subRes = await fetch("http://localhost:5000/api/categories/subcategories")
        if (!subRes.ok) throw new Error("Failed to fetch subcategories")
        const subData = await subRes.json()
        console.log("✅ SUBCATEGORIES LOADED 👉", subData)
        setAllSubcategories(subData || [])
        
        setIsLoadingData(false)
      } catch (err) {
        console.error("❌ Error fetching data:", err)
        toast.error("Failed to load categories & subcategories")
        setIsLoadingData(false)
      }
    }
    fetchData()
  }, [])

  // ✅ FILTER SUBCATEGORY WHEN CATEGORY CHANGES
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const catId = e.target.value
    console.log(`📍 Category selected: ${catId}`)

    // Update form data
    setFormData({
      ...formData,
      category_id: catId,
      subcategory_id: "" // Reset subcategory
    })

    // Filter subcategories
    if (!catId) {
      console.log("❌ No category selected, clearing subcategories")
      setFilteredSubcategories([])
      return
    }

    const filtered = allSubcategories.filter((sub) => {
      return Number(sub.category_id) === Number(catId)
    })

    console.log(`✅ Filtered ${filtered.length} subcategories for category ${catId}:`, filtered)

    setFilteredSubcategories(filtered)

    if (filtered.length === 0) {
      toast.warning(`No subcategories found for this category`)
    }
  }
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setMainImages(Array.from(e.target.files))
    }
  }

  // --- Submit ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!seller) return toast.error("Please login first")

    setLoading(true)

    const data = new FormData()

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value)
      console.log("📤 FORM DATA:", formData)
    })

    data.append("seller_id", String((seller as any).id))
    data.append("type", "simple")

    mainImages.forEach((file) => data.append("images", file))

    try {
    const res = await fetch("http://localhost:5000/api/products/add", {
  method: "POST",
  body: data,
})

const text = await res.text()
console.log("🔥 RAW RESPONSE:", text) // 👈 IMPORTANT

let parsed
try {
  parsed = JSON.parse(text)
} catch (e) {
  console.error("❌ Not JSON:", text)
  toast.error("Server error ❌ (HTML வந்துருக்கு)")
  setLoading(false)
  return
}

if (!res.ok || parsed.success === false) {
  console.error("❌ API ERROR:", parsed)
  toast.error(parsed.message || "Failed ❌")
  setLoading(false)
  return
}

toast.success("Product added successfully ✅")
router.push("/seller/products")
    } catch (err) {
      toast.error("Network error. Please check backend.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <SellerSidebar />
      <main className="flex-1 p-6">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Add New Product</h1>
            <Button type="submit" disabled={loading} className="bg-[#9f2089] hover:bg-[#7a1968] text-white">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Save Product"}
            </Button>
          </div>

          {/* ✅ UI unchanged */}
          {/* rest UI EXACT same as yours */}
          {/* 1. Basic Information & Categories */}
          <Card>
            <CardHeader><CardTitle>Basic Information</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">Product Name</label>
                <Input name="product_name" required onChange={handleInputChange} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea name="description" required onChange={handleInputChange} />
              </div>
              
              <div>
                <label className="text-sm font-medium">Category</label>
                <select 
                  name="category_id" 
                  className="w-full p-2 border rounded-md text-sm" 
                  required 
                  onChange={handleCategoryChange}
                  disabled={isLoadingData}
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat.category_id} value={cat.category_id}>
                      {cat.category_name}
                    </option>
                  ))}
                </select>
              </div>

             <div>
  <label className="text-sm font-medium">Subcategory</label>
  <select 
    name="subcategory_id"
    required
    value={formData.subcategory_id}        // ✅ bind value
    onChange={handleInputChange}           // ✅ update formData
    disabled={!formData.category_id || filteredSubcategories.length === 0}
    className="w-full p-2 border rounded-md text-sm"
  >
    <option value="">
      {!formData.category_id 
        ? "Select Category First" 
        : filteredSubcategories.length === 0 
          ? "No Subcategories Available"
          : "Select Subcategory"
      }
    </option>
    {filteredSubcategories.map((sub) => (
      <option key={sub.subcategory_id} value={sub.subcategory_id}>
        {sub.subcategory_name}
      </option>
    ))}
  </select>
</div>
            </CardContent>
          </Card>

          {/* 2. Pricing, Tax & GST */}
          <Card>
            <CardHeader><CardTitle>Pricing & Tax</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="text-sm font-medium">Selling Price (₹)</label>
                <Input name="price" type="number" required onChange={handleInputChange} />
              </div>
              <div>
                <label className="text-sm font-medium">Tax (%)</label>
                <select name="tax" className="w-full p-2 border rounded-md text-sm" onChange={handleInputChange}>
                  <option value="0">0%</option>
                  <option value="5">5%</option>
                  <option value="12">12%</option>
                  <option value="18">18%</option>
                  <option value="28">28%</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">GST Type</label>
                <select name="gst" className="w-full p-2 border rounded-md text-sm" onChange={handleInputChange}>
                  <option value="0">Exempted</option>
                  <option value="5">GST @ 5%</option>
                  <option value="12">GST @ 12%</option>
                  <option value="18">GST @ 18%</option>
                </select>
              </div>
              <div>
  <label className="text-sm font-medium">Cost Price (₹)</label>
  <Input name="cost_price" type="number" onChange={handleInputChange} />
</div>

<div>
  <label className="text-sm font-medium">Quantity</label>
  <Input name="quantity" type="number" onChange={handleInputChange} />
</div>
<div className="flex gap-2">
  {/* Weight value */}
  <div className="flex-1">
    <label className="text-sm font-medium">Weight</label>
    <Input
      name="weight"
      placeholder="Enter value"
      onChange={handleInputChange}
    />
  </div>

  {/* Weight Unit */}
  <div className="w-32">
    <label className="text-sm font-medium">Unit</label>
    <select
      name="weight_unit"
      className="w-full p-2 border rounded-md text-sm"
      onChange={handleInputChange}
    >
      <option value="g">Gram</option>
      <option value="kg">KG</option>
      <option value="l">Litre</option>
      <option value="ml">ML</option>
      <option value="packet">Packet</option>
      <option value="piece">Piece</option>
    </select>
  </div>
</div>


            </CardContent>
          </Card>

          {/* 4. Main Images */}
          <Card>
            <CardHeader><CardTitle>Product Main Images</CardTitle></CardHeader>
            <CardContent>
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Input type="file" multiple id="main-images" className="hidden" onChange={handleMainImageChange} />
                <label htmlFor="main-images" className="cursor-pointer flex flex-col items-center">
                  <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                  <p className="text-sm font-medium">Click to upload main images</p>
                  <p className="text-xs text-muted-foreground mt-1">{mainImages.length} files selected</p>
                </label>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4 pb-10">
            <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" disabled={loading} className="bg-[#9f2089] hover:bg-[#7a1968] text-white">
              {loading ? "Adding..." : "Submit Product"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}