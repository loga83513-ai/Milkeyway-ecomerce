"use client";
import { ProfileDropdown } from "@/components/navigation/profile-dropdown";

export default function TicketsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-[100dvh] flex flex-col bg-white overflow-x-auto">

      {/* HEADER */}
      <div className="flex justify-end px-4 md:px-6 py-2 border-b bg-white z-50">
        
        {/* DESKTOP ONLY */}
        <div className="hidden md:block">
          <ProfileDropdown />
        </div>

      </div>

      {/* CONTENT (🔥 SCROLL ENABLED) */}
      <div className="flex-1 overflow-x-auto p-4 md:p-6">
        <div className="min-w-[900px]">
          {children}
        </div>
      </div>

    </div>
  );

}