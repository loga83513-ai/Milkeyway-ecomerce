"use client";

import { ProfileDropdown } from "@/components/navigation/profile-dropdown";
import { Menu } from "lucide-react";
import { useState } from "react";

export default function TransactionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 w-full overflow-x-hidden">

      

      {/* DESKTOP HEADER */}
      <div className="hidden md:flex sticky top-0 z-50 bg-white items-center justify-between px-4 md:px-280 py-3 shadow-sm border-b">
       

        <ProfileDropdown />
      </div>

      {/* PAGE CONTENT */}
      <div className="pt-4 px-4 md:px-6">
        {children}
      </div>

    </div>
  );
}