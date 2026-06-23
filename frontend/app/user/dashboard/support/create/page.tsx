"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CreateTicket() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);

  // 🔥 GET USER FROM LOCAL STORAGE
  useEffect(() => {
  let u = null;

  try {
    u = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    u = null;
  }

  if (u) setUser(u);
}, []);
  

  const handleSubmit = async () => {
    if (!user || !user.id) {
  return alert("User not logged in properly");
}

    if (!subject || !message) {
      return alert("Fill all fields");
    }

    try {
      const formData = new FormData();

      formData.append("user_id", String(user.id));
      formData.append("subject", subject);
      formData.append("message", message);

      if (file) formData.append("file", file);

      const res = await fetch("http://localhost:5000/api/tickets/create", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("STATUS:", res.status);
console.log("DATA:", data);

      if (!res.ok) {
        return alert(data.error || "Error");
      }

      alert("Ticket Created ✅");

      router.push("/user/dashboard/support/view");

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="pt-6 px-4 w-full overflow-x-hidden">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#9f2089]">
          Create Ticket
        </h2>

        <button
          className="text-[#9f2089] hover:text-[#7d1a6a] text-sm"
          onClick={() => router.push("/user/dashboard/support/view")}
        >
          History
        </button>
      </div>

      {/* FORM */}
      <div className="w-full max-w-xl flex flex-col gap-3">

        <input
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9f2089]"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <textarea
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#9f2089]"
          placeholder="Message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <input
          type="file"
          className="text-sm"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        <button
          className="mt-4 bg-[#9f2089] text-white py-2 rounded-md font-medium hover:bg-[#7d1a6a] transition"
          onClick={handleSubmit}
        >
          Create Ticket
        </button>

      </div>
    </div>
  );
}