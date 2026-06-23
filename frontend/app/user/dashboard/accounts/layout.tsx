"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProfileDropdown } from "@/components/navigation/profile-dropdown";

export default function AccountsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  
  return (
  <div className="min-h-screen bg--100 w-full overflow-x-hidden">
    
     <div className="hidden md:flex md:sticky md:top-0 z-50 bg-white text-black items-center px-4 md:px-6 py-3 shadow-sm border-b">
  <div className="ml-auto">
    <ProfileDropdown />
  </div>
</div>
  {/* 🔥 STICKY HEADER */}
 
  {/* 🔥 CONTENT */}
  <div className="pt-4 px-4 md:px-6 w-full max-w-full overflow-x-hidden">
  {children}
</div>

</div>
  );
}