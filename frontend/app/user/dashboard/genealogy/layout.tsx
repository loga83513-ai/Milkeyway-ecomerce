"use client";

import { ProfileDropdown } from "@/components/navigation/profile-dropdown";

export default function GenealogyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white-100">

      {/* 🔴 TOP HEADER */}
    <div className="hidden md:flex md:sticky md:top-0 z-50 bg-white text-black items-center px-4 md:px-6 py-3 shadow-sm border-b">
  <div className="ml-auto">
    <ProfileDropdown />
  </div>
</div>
      {/* 🔥 TITLE (NO EXTRA BAR) */}
      {/* <div className="sticky top-[60px] z-40 bg-white">
        <h1 className="text-2xl font-bold py-2 px-4">
          Genealogy
        </h1>
      </div> */}

      {/* CONTENT */}
      <div className="px-4 lg:px-6 py-4">
        {children}
      </div>

    </div>
  );
}