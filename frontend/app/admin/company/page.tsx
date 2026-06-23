"use client";

import { useEffect, useState } from "react";

export default function AdminCompanySettings() {
  const [hit, setHit] = useState("");
  const [purchaseHit, setPurchaseHit] = useState("");
  const [tds, setTds] = useState("");
  const [adminCharge, setAdminCharge] = useState("");

  // ✅ LOAD EXISTING DATA
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/get-hit")
      .then((res) => res.json())
      .then((data) => {
        console.log("SETTINGS:", data);

        setHit(data.hit_value || "");
        setPurchaseHit(data.purchase_hit || "");
        setTds(data.tds_percent || "");
        setAdminCharge(data.admin_charge || "");
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // ✅ UPDATE SETTINGS
  const handleUpdate = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/admin/update-hit",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            hit: Number(hit),
            purchase_hit: Number(purchaseHit),
            tds_percent: Number(tds),
            admin_charge: Number(adminCharge),
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert("Update failed ❌");
        return;
      }

      alert("Settings updated ✅");
      console.log("UPDATED:", data);

    } catch (err) {
      console.error("Update error:", err);
      alert("Server error ❌");
    }
  };

  return (
  <div className="p-6 max-w-xl space-y-4">

    <h2 className="text-2xl font-bold mb-4 text-[#9f2089]">
      Company Settings
    </h2>

    {/* 🔵 NORMAL HIT */}
    <div>
      <label className="block text-sm font-medium mb-1">
        Normal Hit (Other Categories)
      </label>
      <input
        type="number"
        value={hit}
        onChange={(e) => setHit(e.target.value)}
        className="w-full border p-2 rounded"
      />
    </div>

    {/* 🔴 PURCHASE HIT */}
    <div>
      <label className="block text-sm font-medium mb-1">
        Purchase Hit (Category 7)
      </label>
      <input
        type="number"
        value={purchaseHit}
        onChange={(e) => setPurchaseHit(e.target.value)}
        className="w-full border p-2 rounded"
      />
    </div>

    {/* 💰 TDS */}
    <div>
      <label className="block text-sm font-medium mb-1">
        TDS %
      </label>
      <input
        type="number"
        value={tds}
        onChange={(e) => setTds(e.target.value)}
        className="w-full border p-2 rounded"
      />
    </div>

    {/* 💰 ADMIN CHARGE */}
    <div>
      <label className="block text-sm font-medium mb-1">
        Admin Charge (%)
      </label>

      <div className="relative">
        <input
          type="number"
          value={adminCharge}
          onChange={(e) => setAdminCharge(e.target.value)}
          className="w-full border p-2 rounded pr-10"
        />

        <span className="absolute right-3 top-2 text-gray-500">
          %
        </span>
      </div>
    </div>

    {/* ✅ BUTTON */}
    <button
      onClick={handleUpdate}
      className="w-full bg-[#9f2089] text-white py-2 rounded hover:opacity-90"
    >
      Update Settings
    </button>

  </div>
);
}