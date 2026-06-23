"use client";

import { useEffect, useState } from "react";

export default function HitSettings() {
  const [hit, setHit] = useState("");
  const [tds, setTds] = useState("");
  const [charge, setCharge] = useState("");

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const res = await fetch("http://localhost:5000/api/admin/hit");
    const data = await res.json();

    setHit(data.hit || "");
    setTds(data.tds_percent || "");
    setCharge(data.admin_charge || "");
  };

  const saveSettings = async () => {
    await fetch("http://localhost:5000/api/admin/hit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        hit,
        tds_percent: tds,
        admin_charge: charge
      }),
    });

    alert("Settings Updated ✅");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <h1 className="text-2xl font-bold text-[#9f2089] mb-6">Admin Settings</h1>

        <div className="bg-gray-100 p-6 rounded-lg space-y-4">

          <input
            type="number"
            placeholder="Hit Value"
            value={hit}
            onChange={(e) => setHit(e.target.value)}
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            placeholder="TDS %"
            value={tds}
            onChange={(e) => setTds(e.target.value)}
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            placeholder="Admin Charge %"
            value={charge}
            onChange={(e) => setCharge(e.target.value)}
            className="w-full border p-2 rounded"
          />

          <button
            onClick={saveSettings}
           className="bg-[#9f2089] hover:bg-[#7d1a6b] text-white px-4 py-2 rounded-md font-medium transition"
          >
            Save
          </button>

        </div>
      </div>
    </div>
  );
}