"use client";

import { useEffect, useState } from "react";

export default function CeilingLimitPage() {
  const [value, setValue] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/admin/ceiling-limit");
    const data = await res.json();
    setValue(data.ceiling_limit || "");
  };

  const saveData = async () => {
    await fetch("http://localhost:5000/api/admin/ceiling-limit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ceiling_limit: value }),
    });

    alert("Ceiling Limit Updated ✅");
    fetchData();
  };

  return (
  <div className="px-4 py-6">

    <div className="w-full max-w-md">

      <h1 className="text-2xl font-bold text-[#9f2089] mb-6">
        Ceiling Limit
      </h1>

      <p className="text-sm text-gray-500 mb-6">
        Update ceiling limit value
      </p>

      <p className="text-xs text-gray-500 mb-2">
        Current: {value}
      </p>

      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter Ceiling Limit"
        className="w-full border px-4 py-2 mb-4 rounded"
      />

      <button
        onClick={saveData}
        className="bg-[#9f2089] hover:bg-[#7d1a6b] text-white px-4 py-2 rounded-md font-medium transition"
      >
        Submit
      </button>

    </div>
  </div>
);
}