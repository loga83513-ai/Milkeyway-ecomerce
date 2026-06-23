"use client";

import { useState, useEffect } from "react";

export default function DashboardNavbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    setUser(u);
  }, []);

//   return (
//     // <div className="w-full bg-[#8B0000] text-white px-4 py-3 flex justify-between items-center">

//       {/* LEFT */}
//       {/* <div className="flex items-center gap-2 font-bold text-lg">
        
//       </div> */}

//       {/* CENTER */}
//       {/* <div className="text-sm hidden md:block">
//         Earning Wallet : ₹0.00 / Trading Wallet : ₹0.00
//       </div> */}

//       {/* RIGHT */}
//       {/* <div className="relative">
//         <div
//           onClick={() => setOpen(!open)}
//           className="flex items-center gap-2 cursor-pointer"
//         >
//           <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
//             {user?.username?.charAt(0) || "U"}
//           </div>

//           <span className="hidden md:block">
//             {user?.username}
//           </span>
//         </div> */}

//         {/* DROPDOWN */}
//         {/* {open && (
//           <div className="absolute right-0 mt-2 bg-white text-black rounded shadow-md w-52 z-50">
//             <div className="p-3 border-b">
//               <p className="font-semibold">{user?.username}</p>
//               <p className="text-xs text-gray-500">{user?.ref_id}</p>
//             </div>

//             <button
//               onClick={() => {
//                 localStorage.clear();
//                 window.location.href = "/login";
//               }}
//               className="w-full text-left px-3 py-2 hover:bg-gray-100"
//             >
//               Logout
//             </button>
//           </div>
//         )} */}
      
//     // </div>
//   );
}