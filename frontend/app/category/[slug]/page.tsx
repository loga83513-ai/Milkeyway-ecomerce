"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Navbar } from "@/components/navigation/navbar"
//import { MegaMenu } from "@/components/navigation/mega-menu"
import { Footer } from "@/components/navigation/footer"
import { ProductCard } from "@/components/products/product-card"
import { ChevronRight } from "lucide-react"

export default function CategoryPage() {
  const params = useParams()
  const slug = params.slug as string

  const [category, setCategory] = useState<any>(null)
  const [subcategories, setSubcategories] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  // const [products, setProducts] = useState<any[]>([])

  // ✅ FETCH CATEGORY FROM DB
 useEffect(() => {
  fetch("http://localhost:5000/api/categories")
    .then(res => res.json())
    .then(async (data) => {
      const selectedCategory = data.find(
        (cat: any) => cat.category_slug === slug
      )

      if (!selectedCategory) return

      // 🔥 GET CATEGORY ID
      const categoryId = selectedCategory.category_id

      // 🔥 FETCH PRODUCTS (MAIN FIX)
      const res = await fetch(
        `http://localhost:5000/api/products/category/${categoryId}`
      )

      const productData = await res.json()
      setProducts(productData)
    })
    .catch(err => console.error(err))
}, [slug])
  // ✅ FETCH PRODUCTS
  // useEffect(() => {
  //   fetch(`http://localhost:5000/api/products/category/${slug}`)
  //     .then(res => res.json())
  //     .then(data => setProducts(data))
  // }, [slug])

  // if (!category) {
  //   return <div className="p-10">Loading...</div>
  // }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* <MegaMenu /> */}

      <main className="flex-1 bg-muted/30">

        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/">Home</Link>
            <ChevronRight className="h-4 w-4" />
           <span>{slug.replaceAll("-", " ")}</span>
          </nav>
        </div>

        {/* Header */}
        <div className="bg-gradient-to-r from-[#9f2089] to-[#c44569] py-8">
          <div className="container mx-auto px-4">
          <h1 className="text-2xl text-white font-bold capitalize">
  {slug.replaceAll("-", " ")}
</h1>
          </div>
        </div>

       

        {/* ✅ PRODUCTS */}
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-xl mb-6">Products</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((product) => {
          const imageUrl = product?.image_url
  ? `http://localhost:5000/uploads/${product.image_url.split(",")[0]}`
  : "/placeholder.png"
              return (
               <ProductCard
  key={product.id}
  product={{
    id: product.id,
    product_name: product.product_name,
    price: product.price,
    image_url: product.image_url, // ✅ THIS FIX
  } as any}
/>
              )
            })}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  )
}