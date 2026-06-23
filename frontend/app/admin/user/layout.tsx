"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default function TicketsLayout({ children }: any) {
  const { collapsed } = useSidebar();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white w-full flex overflow-x-auto">

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <div
          className={`fixed top-0 right-0 z-50 bg-white border-b shadow-sm h-18 flex items-center px-4 md:px-6 transition-all duration-300 ${
            collapsed ? "md:left-20" : "md:left-64"
          } left-0`}
        >
          {/* MOBILE MENU */}
          <button
            className="md:hidden mr-3"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} />
          </button>

          {/* ❌ remove if not needed */}
          {/* <h1 className="font-semibold text-black">Company</h1> */}
        </div>

        {/* MOBILE SIDEBAR */}
        {mobileOpen && (
          <div className="fixed inset-0 z-[9999] md:hidden flex">

            {/* SIDEBAR */}
            <div className="w-64 bg-white h-full shadow-lg">
              <AdminSidebar />
            </div>

            {/* OVERLAY */}
            <div
              className="flex-1 bg-black/40"
              onClick={() => setMobileOpen(false)}
            />
          </div>
        )}

        {/* 🔥 CONTENT (SCROLL ENABLED) */}
        <div className="pt-14 p-4 md:p-6 overflow-x-auto">
          <div className="min-w-[900px]">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
}