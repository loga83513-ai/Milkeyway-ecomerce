"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export function FeaturedSections() {

  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {

    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products")
        const data = await res.json()

        console.log("HOME PRODUCTS 👉", data)

        let finalData: any[] = []

        // ✅ SAFE ARRAY
        if (Array.isArray(data)) {
          finalData = data
        } else if (data?.data && Array.isArray(data.data)) {
          finalData = data.data
        }

        // ✅ REMOVE PRODUCTS WITHOUT IMAGE
        finalData = finalData.filter(
          (p) => p.image_url && p.image_url !== "null"
        )

        setProducts(finalData)

      } catch (err) {
        console.error("Fetch Error ❌", err)
        setProducts([])
      }
    }

    fetchProducts()

  }, [])

  // ✅ LIMIT TRENDING
  const trendingProducts = products.slice(0, 10)

  return (
    <section className="p-6">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Trending Now</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

        {trendingProducts.length > 0 ? (
        trendingProducts.map((product: any) => {

  const imageUrl =
    product.image_url
      ? `http://localhost:5000/uploads/${product.image_url.split(",")[0]}`
      : "https://via.placeholder.com/300x300?text=No+Image"

  return (
     <div key={product.product_id || product.id}>
      <Link href={`/product/${product.product_id || product.id}`}>
        <div className="border rounded-lg p-2 hover:shadow-md">

          <img
            src={imageUrl}
            alt={product.product_name}
            className="w-full h-40 object-cover rounded"
          />

          <p className="mt-2 text-sm font-medium">
            {product.product_name || "No Name"}
          </p>

          <p className="text-[#9f2089] font-bold">
            ₹{product.price || 0}
          </p>

          <p className="text-xs text-gray-500">
            {product.category || "N/A"} • {product.sub_category || product.subcategory || "N/A"}
          </p>

        </div>
      </Link>
    </div>
  )
})
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products available
          </p>
        )}

      </div>
    </section>
  )
}