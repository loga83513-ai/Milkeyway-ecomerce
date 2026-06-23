"use client"

import { Navbar } from "@/components/navigation/navbar"
// import { MegaMenu } from "@/components/navigation/mega-menu"
import { HeroBanner } from "@/components/home/hero-banner"
import { FeaturedSections } from "@/components/home/featured-sections"
import { CategoryCarousel } from "@/components/home/category-carousel" // ✅ ADD THIS
import { Footer } from "@/components/navigation/footer"

export default function HomePage() {

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* <MegaMenu /> */}
      
      <main className="flex-1">
        <HeroBanner />

        <CategoryCarousel />   {/* ✅ UNCOMMENT */}

        <FeaturedSections />
      </main>

      <Footer />
    </div>
  )
}