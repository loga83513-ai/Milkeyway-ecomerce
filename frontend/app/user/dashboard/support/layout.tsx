"use client";

import { ProfileDropdown } from "@/components/navigation/profile-dropdown";

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 w-full overflow-x-hidden">

      {/* TOP HEADER */}
      <div className="hidden md:flex md:sticky md:top-0 z-50 bg-white items-center justify-between px-4 md:px-280 py-3 shadow-sm border-b">
        
       

        <ProfileDropdown />
      </div>

      {/* PAGE CONTENT */}
      <div className="pt-4 px-4 md:px-6 w-full max-w-full overflow-x-hidden">
        {children}
      </div>

    </div>
  );
}