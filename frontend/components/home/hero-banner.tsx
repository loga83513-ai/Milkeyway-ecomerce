"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const banners = [
  {
    id: 1,
    title: "Lowest Prices",
    subtitle: "Best Offers",
    description: "Grab products at lowest prices",
    cta: "Shop Now",
    link: "/offers/lowest-price", // 🔥 NEW PAGE
    bgImage: "/banners/banner1.jpg",
  },
  {
    id: 2,
    title: "Grocery Items",
    subtitle: "Daily Needs",
    description: "All grocery essentials",
    cta: "Shop Now",
    link: "/category/grocery-items", // 🔥 slug match
    bgImage: "/banners/banner2.jpg",
  },
  {
    id: 3,
    title: "Masala Items",
    subtitle: "Spicy Deals",
    description: "Best masala products",
    cta: "Shop Now",
    link: "/category/masala-items",
    bgImage: "/banners/banner3.jpg",
  },
  {
    id: 4,
    title: "Oil & Tiffin",
    subtitle: "Kitchen Essentials",
    description: "Oil & Tiffin items",
    cta: "Shop Now",
    link: "/category/oil-items",
    bgImage: "/banners/banner4.jpg",
  },
]
export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length)
  }

  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[200px] md:h-[300px] lg:h-[400px]">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={cn(
              "absolute inset-0 transition-transform duration-500 ease-in-out bg-cover bg-center",
              index === currentSlide
                ? "translate-x-0"
                : index < currentSlide
                ? "-translate-x-full"
                : "translate-x-full"
            )}
            style={{
              backgroundImage: `url(${banner.bgImage})`,
            }}
          >
            {/* 🔥 Dark Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="container mx-auto px-4 h-full flex items-center relative z-10">
              <div className="max-w-lg text-white">
                <p className="text-sm md:text-base font-medium opacity-90 mb-1">
                  {banner.subtitle}
                </p>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
                  {banner.title}
                </h2>
                <p className="text-sm md:text-lg opacity-90 mb-6">
                  {banner.description}
                </p>
                <Link
                  href={banner.link}
                  className="inline-block bg-white text-gray-900 px-6 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  {banner.cta}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
      >
        <ChevronLeft className="h-5 w-5 text-gray-800" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
      >
        <ChevronRight className="h-5 w-5 text-gray-800" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-colors",
              index === currentSlide ? "bg-white" : "bg-white/50"
            )}
          />
        ))}
      </div>
    </section>
  )
}