"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { SellerSidebar } from "@/components/seller/seller-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react"
import { toast } from "sonner"

import { Upload } from "lucide-react"
import { motion } from "framer-motion"


interface SellerProduct {
  id: string
  name: string
  price: number
   quantity: number   // ✅ ADD THIS
  category: string
  status: "active" | "inactive"
  views: number
  sales: number
}

export default function SellerProductsPage() {
  const { seller } = useAuth()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [products, setProducts] = useState<SellerProduct[]>([])
  const [isEditOpen, setIsEditOpen] = useState(false)
const [selectedProduct, setSelectedProduct] = useState<any>(null)

  // 1. Fetch function-ஐ useEffect-க்கு வெளியே வைப்பது நல்லது அல்லது உள்ளே சரியாக அழைக்க வேண்டும்
  const fetchSellerProducts = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/all`);
      
      // JSON செக்
      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        console.error("Backend did not return JSON");
        return;
      }

      const data = await res.json();
      
      // ✅ டேட்டா மேப்பிங் - p.product_name என்பதை p.name ஆக மாற்றுகிறோம்
  const myProducts = data
  .filter((p: any) => seller && String(p.seller_id) === String((seller as any).id))
  .map((p: any) => ({
    ...p,
    id: String(p.id),
    name: p.product_name,
    price: p.price,
  stock: p.quantity,
    category: p.category,
    subcategory: p.sub_category,       // ✅ NEW LINE ADDED
    status: p.status === "approved" ? "active" : "inactive",
    views: p.views || 0,
    sales: p.sales || 0
  }));

      setProducts(myProducts);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    if (!seller) {
      router.push("/seller/login");
      return;
    }
    fetchSellerProducts();
  }, [seller, router]);

  // 2. Search filtering - Safe implementation
  const filteredProducts = products.filter(product => {
    const nameToSearch = product.name ? String(product.name).toLowerCase() : "";
    const query = searchQuery.toLowerCase();
    return nameToSearch.includes(query);
  });

  const handleDelete = async (id: string) => {
  if (!confirm("Delete?")) return;

  await fetch(`http://localhost:5000/api/products/${id}`, {
    method: "DELETE"
  });

  fetchSellerProducts(); // refresh
};
const handleEdit = (id: string) => {
  router.push(`/seller/products/edit/${id}`);
};

  const toggleStatus = (id: string) => {
    const updatedProducts = products.map(p =>
      p.id === id ? { ...p, status: p.status === "active" ? "inactive" as const : "active" as const } : p
    )
    setProducts(updatedProducts)
    toast.success("Status changed (Local)")
  }

  if (!seller) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-[#9f2089] border-t-transparent rounded-full" />
      </div>
    )
  }
  const handleUpdate = async () => {
  try {
    await fetch(`http://localhost:5000/api/products/admin-edit/${selectedProduct.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        product_name: selectedProduct.name,
        price: selectedProduct.price,
        quantity: selectedProduct.quantity
      })
    })

    toast.success("Product updated ✅")
    setIsEditOpen(false)
    fetchSellerProducts() // refresh

  } catch (err) {
    console.error(err)
    toast.error("Update failed ❌")
  }
}
  

  return (
    <div className="flex min-h-screen bg-muted/30">
      <SellerSidebar />
      <main className="flex-1 p-6">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Products</h1>
              <p className="text-muted-foreground">Manage your product catalog</p>
            </div>
            <Link href="/seller/products/add">
              <Button className="bg-[#9f2089] hover:bg-[#7a1968] text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Product
              </Button>
            </Link>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">All Products ({filteredProducts.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No products found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Product</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Price</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Quantity</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Views</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Sales</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b border-border hover:bg-muted/50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-foreground">{product.name}</p>
                              <p className="text-sm text-muted-foreground">{product.category}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-medium">₹{product.price}</td>
                          <td className="py-3 px-4">{product.quantity}</td>
                          <td className="py-3 px-4">
                            <span className="flex items-center gap-1">
                              <Eye className="h-4 w-4 text-muted-foreground" />
                              {product.views}
                            </span>
                          </td>
                          <td className="py-3 px-4">{product.sales}</td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => toggleStatus(product.id)}
                              className={`px-2 py-1 text-xs rounded-full ${
                                product.status === "active"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-gray-100 text-gray-700"
                              }`}
                            >
                              {product.status}
                            </button>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <button
  onClick={() => {
    setSelectedProduct(product)
    setIsEditOpen(true)
  }}
  className="p-2 hover:bg-muted rounded-lg transition-colors"
>
  <Edit className="h-4 w-4 text-muted-foreground" />
</button>
                              <button
                                onClick={() => handleDelete(product.id)}
                                className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        {isEditOpen && selectedProduct && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 space-y-5"
    >

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Edit Product</h2>
        <button
          onClick={() => setIsEditOpen(false)}
          className="text-gray-500 hover:text-black"
        >
          ✕
        </button>
      </div>

      {/* IMAGE PREVIEW */}
      <div className="flex flex-col items-center gap-3">
        <img
          src={`http://localhost:5000/uploads/${selectedProduct.image_url?.split(",")[0]}`}
          className="w-32 h-32 object-cover rounded-lg border"
        />

        <label className="flex items-center gap-2 text-sm text-blue-600 cursor-pointer">
          <Upload size={16} />
          Change Image
          <input
            type="file"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) {
                setSelectedProduct({
                  ...selectedProduct,
                  newImage: file
                })
              }
            }}
          />
        </label>
      </div>

      {/* PRODUCT NAME */}
      <div>
        <label className="text-sm">Product Name</label>
        <input
          className="w-full border rounded-lg p-2 mt-1"
          value={selectedProduct.name}
          onChange={(e) =>
            setSelectedProduct({
              ...selectedProduct,
              name: e.target.value
            })
          }
        />
      </div>

      {/* PRICE + QUANTITY */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm">Price</label>
          <input
            type="number"
            className="w-full border rounded-lg p-2 mt-1"
            value={selectedProduct.price}
            onChange={(e) =>
              setSelectedProduct({
                ...selectedProduct,
                price: Number(e.target.value)
              })
            }
          />
        </div>

        <div>
          <label className="text-sm">Quantity</label>
          <input
            type="number"
            className="w-full border rounded-lg p-2 mt-1"
            value={selectedProduct.quantity}
            onChange={(e) =>
              setSelectedProduct({
                ...selectedProduct,
                quantity: Number(e.target.value)
              })
            }
          />
        </div>
      </div>

      {/* CATEGORY */}
      <div>
        <label className="text-sm">Category</label>
        <select
          className="w-full border rounded-lg p-2 mt-1"
          value={selectedProduct.category}
          onChange={(e) =>
            setSelectedProduct({
              ...selectedProduct,
              category: e.target.value
            })
          }
        >
          <option>Grocery Items</option>
          <option>Masala Items</option>
          <option>Oil Items</option>
          <option>Tiffin Items</option>
        </select>
      </div>

      {/* BUTTONS */}
      <div className="flex gap-3 pt-3">
        <button
          onClick={() => setIsEditOpen(false)}
          className="flex-1 border py-2 rounded-lg"
        >
          Cancel
        </button>

        <button
          onClick={async () => {
            if (!selectedProduct.name || !selectedProduct.price) {
              alert("Please fill all required fields")
              return
            }

            try {
              const formData = new FormData()
              formData.append("product_name", selectedProduct.name)
              formData.append("price", selectedProduct.price)
              formData.append("quantity", selectedProduct.quantity)

              if (selectedProduct.newImage) {
                formData.append("image", selectedProduct.newImage)
              }

              await fetch(
                `http://localhost:5000/api/products/admin-edit/${selectedProduct.id}`,
                {
                  method: "PUT",
                  body: formData
                }
              )

              alert("Updated successfully ✅")
              setIsEditOpen(false)
              fetchSellerProducts()

            } catch (err) {
              console.error(err)
              alert("Update failed ❌")
            }
          }}
          className="flex-1 bg-[#9f2089] text-white py-2 rounded-lg"
        >
          Save Changes
        </button>
      </div>

    </motion.div>
  </div>
)}
✅ 🚀 WHAT YO
      </main>
    </div>
  )
}