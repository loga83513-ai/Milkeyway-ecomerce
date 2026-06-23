"use client"

import { useEffect, useState } from "react"
import { ProductCard } from "@/components/products/product-card"

export default function LowestPricePage() {
  const [products, setProducts] = useState<any[]>([])
useEffect(() => {
  fetch("http://localhost:5000/api/products/lowest-price")
    .then(res => res.json())
    .then(data => {
      console.log("API DATA:", data)

      setProducts(
        Array.isArray(data)
          ? data
          : data.products || data.data || []
      )
    })
}, [])
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Lowest Price Products</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={{
              id: product.id,
              product_name: product.product_name,
              price: product.price,
              image_url: product.image_url,
            }}
          />
        ))}
      </div>
    </div>
  )
}