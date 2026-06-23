"use client";

import Sidebar from "../../components/user/Sidebar";
import { SidebarProvider, useSidebar } from "../../contexts/SidebarContext";
import { useEffect, useState } from "react"

function LayoutContent({ children }: any) {
  const { collapsed } = useSidebar();
  const [isAdminView, setIsAdminView] = useState(false)

  useEffect(() => {
    const admin = localStorage.getItem("admin")
    const user = localStorage.getItem("user")

    // 🔥 If both exist → admin impersonation
    if (admin && user) {
      setIsAdminView(true)
    }
  }, [])

  return (
    <div className="flex w-full overflow-x-hidden">
      {/* {isAdminView && (
  <div className="fixed top-2 right-4 z-50">
    <button
      onClick={() => {
        // 🔥 REMOVE USER SESSION
        localStorage.removeItem("user")

        // 🔥 GO BACK TO ADMIN
        window.location.href = "/admin"
      }}
      className="bg-red-600 text-white px-4 py-2 rounded shadow"
    >
      Back to Admin
    </button>
  </div>
)} */}

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
     <div
  className={`
    flex-1
    w-full
    min-w-0
    overflow-x-hidden
    transition-all duration-300

    ${collapsed ? "md:ml-20" : "md:ml-64"}

    mt-14 md:mt-0
  `}
>
  {children}
</div>
    </div>
  );
}

export default function UserLayout({ children }: any) {
  return (
    <SidebarProvider>
      <LayoutContent>{children}</LayoutContent>
    </SidebarProvider>
  );
}