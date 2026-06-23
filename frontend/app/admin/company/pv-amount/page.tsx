"use client";

import { useEffect, useState } from "react";

export default function PairRatePage() {
  const [value, setValue] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/admin/pair-rate");
    const data = await res.json();
    setValue(data.pair_rate || "");
  };

  const saveData = async () => {
    await fetch("http://localhost:5000/api/admin/pair-rate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ pair_rate: value }),
    });

    alert("Pair Rate Updated ✅");
    fetchData();
  };

  return (
  

    <div className="p-6 space-y-4">

      <h1 className="text-2xl font-bold text-[#9f2089] mb-6">Pair Rate</h1>

      <p className="text-sm text-gray-500 mb-6">
        Update pair income amount
      </p>

      <p className="text-xs text-gray-500 mb-2">
        Current: {value}
      </p>

      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter Pair Rate"
        className="w-full border px-4 py-2 mb-4 rounded"
      />

      <button
        onClick={saveData}
        className="bg-[#9f2089] hover:bg-[#7d1a6b] text-white px-4 py-2 rounded-md font-medium transition"
      >
        Submit
      </button>

    </div>
  
);
}