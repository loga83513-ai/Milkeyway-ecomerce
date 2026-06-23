"use client";

import { useEffect, useState } from "react";
import DashboardNavbar from "@/components/dashboard/Navbar";

export default function MyDirect() {
  const [data, setData] = useState<any[]>([]);
  const [refId, setRefId] = useState<string | null>(null);

  // ✅ Load ref_id
  useEffect(() => {
    const id = localStorage.getItem("ref_id");

    console.log("🔥 LOCAL REF ID:", id);

    if (id) {
      setRefId(id);
      fetchData(id); // 🔥 DIRECT PASS
    }
  }, []);
  

  // ✅ Fetch function
  const fetchData = async (id: string) => {
    try {
      console.log("📡 CALLING API WITH:", id);
    console.log("URL:", `http://localhost:5000/api/users/my-direct/${id}`);

      const res = await fetch(
        
        `http://localhost:5000/api/users/my-direct/${id}`

      );

      const d = await res.json();

      console.log("✅ API RESPONSE:", d);

      setData(Array.isArray(d) ? d : []);
    } catch (err) {
      console.error("❌ FETCH ERROR:", err);
    }
  };

  return (
    <div>

    {/* <DashboardNavbar />   🔥 TOP BAR */}
   <div className="h-screen bg-white pt-2 overflow-hidden">

 {/* 🔥 HEADING */}
  <h2 className="text-2xl font-bold text-[#9f2089] mb-6">
   My Direct
</h2>

  <div className="flex flex-col items-start space-y-3 h-[calc(100vh-120px)] overflow-y-auto pr-2 mt-2">

    {data.length > 0 ? (
      data.map((user) => (
        <div
          key={user.id}
          className="bg-[#f3e8ff] border border-gray-200 rounded-xl p-4 shadow-sm w-full max-w-md"
        >
              <h3 className="font-semibold text-purple-800">
                {user.username} ({user.ref_id})
              </h3>

              <p className="text-sm text-gray-600 mt-1">
                Mobile: {user.phone || "-"}
              </p>

              <div className="mt-2 space-y-1 text-sm">

  <p>
     <span className="text-black-600 font-semibold">Active</span>/Total: 
    <span className="text-black-600 font-semibold">
      {user.total || 0}
    </span> 
    / {user.tot_count || 0}
  </p>

  <p>
     Left <span className="text-black-600 font-semibold">Active</span>/Total: 
    <span className="text-black-600 font-semibold">
      {user.active_left || 0}
    </span> 
    / {user.left_count || 0}
  </p>

  <p>
     Right <span className="text-black-600 font-semibold">Active</span>/Total: 
    <span className="text-black-600 font-semibold">
      {user.active_right || 0}
    </span> 
    / {user.right_count || 0}
  </p>

</div>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(user.created_at).toLocaleString()}
              </p>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">
            No Direct Users Found
          </p>
        )}

      </div>
    </div>
    </div>
  );
}