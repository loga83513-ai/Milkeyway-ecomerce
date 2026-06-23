"use client";
import { useState } from "react";

export default function AddNews() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async () => {
    await fetch("http://localhost:5000/api/news/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    alert("News Added ✅");
    setTitle("");
    setContent("");
  };

  return (
  <div className="p-6 w-full space-y-4">

    <h2 className="text-2xl font-bold text-[#9f2089] mb-6">Add News</h2>

    <input
      className="w-full border p-2 rounded"
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <textarea
      className="w-full border p-2 rounded"
      rows={5}
      placeholder="Content"
      value={content}
      onChange={(e) => setContent(e.target.value)}
    />

    <button
      onClick={handleSubmit}
     className="bg-[#9f2089] hover:bg-[#7d1a6b] text-white px-4 py-2 rounded-md font-medium transition"
    >
      Submit
    </button>

  </div>
);}