"use client";

import { useSidebar } from "@/contexts/SidebarContext";

export default function TicketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { collapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-gray-100 w-full overflow-x-hidden flex">

      {/* 🔥 SIDEBAR SPACE (dynamic width) */}
      <div
        className={`hidden md:block flex-shrink-0 transition-all duration-300 ${
          collapsed ? "w-20" : "w-4"
        }`}
      />

      {/* 🔥 MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* 🔥 TOP HEADER (DYNAMIC LEFT POSITION) */}
        <div
          className={`fixed top-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm h-14 flex items-center px-6 transition-all duration-300 ${
            collapsed ? "md:left-20" : "md:left-64"
          } left-0`}
        >
          <h1 className="font-semibold text-black">
            Category
          </h1>
        </div>

        {/* 🔥 SPACER */}
        <div className="h-14" />

        {/* 🔥 CONTENT */}
        <div className="p-4 md:p-6 text-left">
          {children}
        </div>

      </div>
    </div>
  );
}