"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import DashboardNavbar from "@/components/dashboard/Navbar";

export default function Page() {
  const [levels, setLevels] = useState<any[]>([]);
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
    // ✅ ADD HERE
 const [currentRefId, setCurrentRefId] = useState<string | null>(null);
 const searchParams = useSearchParams();
useEffect(() => {
  const queryRef = searchParams.get("ref"); // 👈 URLல இருந்து
  const storedRef = localStorage.getItem("ref_id");

  console.log("🔥 QUERY REF:", queryRef);
  console.log("🔥 STORED REF:", storedRef);

  if (queryRef) {
    setCurrentRefId(queryRef); // ✅ user click panna id
  } else if (storedRef) {
    setCurrentRefId(storedRef); // ✅ default login user
  } else {
    console.log("❌ NO REF ID FOUND");
  }
}, [searchParams]);
 useEffect(() => {
  if (!currentRefId) return;

  console.log("📡 FETCHING FOR:", currentRefId);

  fetch(`http://localhost:5000/api/users/my-team-levels/${currentRefId}`)
    .then(res => res.json())
    .then(data => {
      console.log("✅ LEVEL DATA:", data);
      setLevels(data.data || []);
    });

}, [currentRefId]);
  // useEffect(() => {
  //   const id = refId || localStorage.getItem("ref_id");

  //   fetch(`http://localhost:5000/api/users/my-team-levels/${id}`)
  //     .then(res => res.json())
  //     .then(data => setLevels(data.data || []));
  // }, [refId]);
  

useEffect(() => {
  if (!currentRefId) return;

  fetch(`http://localhost:5000/api/users/user-details/${currentRefId}`)
    .then(res => res.json())
    .then(data => setUser(data));
}, [currentRefId]);
// useEffect(() => {
//   document.body.style.overflow = "hidden";

//   return () => {
//     document.body.style.overflow = "auto";
//   };
// }, []);

 return (
  <div>

    {/* <DashboardNavbar />   🔥 TOP BAR */}

     <div className="space-y-2 pr-2 mt-2">

<h2 className="text-2xl font-bold text-[#9f2089] mb-4">
  My Team
</h2>

{user && (
  <div className="bg-white p-3 rounded-xl shadow-sm border mb-4 mt-2 w-fit">
        <p className="text-sm text-gray-600">
          Username :
          <span className="ml-2 text-pink-600 font-semibold">
            {user.username}
          </span>
        </p>

        <p className="text-sm text-gray-600 mt-1">
          User ID :
          <span className="ml-2 text-pink-600 font-semibold">
            {user.ref_id}
          </span>
        </p>
      </div>
    )}

    {/* LEVEL TABLE HEADER */}
    <div className="max-w-xl">

     <div className="flex justify-between items-center bg-white border px-2 py-1 mb-1 rounded-lg shadow-sm">
        <span>Level</span>
        <div className="flex gap-12">
          <span>Active</span>
          <span>Total</span>
        </div>
      </div>

      {/* LEVEL LIST */}
      {levels.map((lvl) => (
        <div
          key={lvl.level}
          onClick={() =>
            router.push(
              `/user/dashboard/genealogy/team/${lvl.level}?ref=${currentRefId}`
            )
          }
          className="flex justify-between items-center bg-white border px-2 py-2 mb-2 rounded-lg shadow-sm cursor-pointer hover:bg-gray-50 transition"
        >
          <span className="font-medium text-gray-800">
            Level {lvl.level}
          </span>

          <div className="flex gap-14 text-blue-600 font-semibold">
            {/* ACTIVE */}
            <span
              onClick={(e) => {
                e.stopPropagation();
                router.push(
                  `/user/dashboard/genealogy/team/${lvl.level}?ref=${currentRefId}&type=active`
                );
              }}
              className="hover:underline cursor-pointer"
            >
              {lvl.activated_users}
            </span>

            {/* TOTAL */}
            <span>{lvl.total_users}</span>
          </div>
        </div>
      ))}

    </div>
  </div>
  </div>
  
);
}