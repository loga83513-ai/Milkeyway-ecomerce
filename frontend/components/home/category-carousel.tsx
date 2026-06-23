"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export function CategoryCarousel() {

  const [categories, setCategories] = useState<any[]>([])

  // ✅ Fetch categories
  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then(res => res.json())
      .then(data => {
        console.log("🔥 DB DATA:", data)
        setCategories(data)
      })
      .catch(err => console.error(err))
  }, [])

  return (
    <section className="py-0 ">
      <div className="container mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-2xl md:text-3xl font-bold text-white-800 text-center mb-2">
          Shop by Category
        </h2>

        <p className="text-center text-gray-500 mb-8 text-sm">
          Visit our shop to see amazing products
        </p>

        {/* ✅ GRID LAYOUT (LIKE IMAGE 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-6 md:grid-cols-4 gap-3 justify-items-center">

          {categories.map((category) => {

            const id = category.category_id
            const name = category.category_name
            const slug = category.category_slug
            const image = category.image

            return (
              <Link
                key={id}
                href={`/category/${slug}`}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden w-40 md:w-56">

                  {/* IMAGE */}
                  <div className="h-32 md:h-40 overflow-hidden">
  <img
    src={
      image
        ? `http://localhost:5000${image}`
        : "/images/placeholder.jpg"
    }
    alt={name}
    className="w-full h-full object-cover 
               transition-transform duration-300 
               group-hover:scale-110"
  />
</div>

                  {/* NAME */}
                  <div className="p-3 text-center">
                    <p className="text-sm md:text-base font-medium text-gray-700">
                      {name}
                    </p>
                  </div>

                </div>
              </Link>
            )
          })}

        </div>

      </div>
    </section>
  )
}