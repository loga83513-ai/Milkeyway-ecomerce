"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function AdminChat() {
  const { id } = useParams();

  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");

  // 🔥 FETCH CHAT
  const fetchChat = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/tickets/chat/${id}`
      );
      const data = await res.json();
      setMessages(data.data || []);
    } catch (err) {
      console.error("Fetch chat error:", err);
    }
  };

  useEffect(() => {
    fetchChat();

    const interval = setInterval(fetchChat, 2000);
    return () => clearInterval(interval);
  }, []);

  // 🔥 SEND MESSAGE
  const sendMessage = async () => {
    if (!text.trim()) return;

    try {
      await fetch("http://localhost:5000/api/tickets/chat/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ticket_id: id,
          message: text,
          sender: "admin",
        }),
      });

      setText("");
      fetchChat();
    } catch (err) {
      console.error("Send error:", err);
    }
  };

  // 🔥 FORMAT TIME (ONLY TIME)
  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // 🔥 FORMAT DATE
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  let lastDate = "";

  return (
    <div className="h-full flex flex-col bg-white">

      

      {/* 🔥 ONLY MESSAGE SCROLL */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">

        {messages.map((m) => {
          const currentDate = formatDate(m.created_at);
          const showDate = currentDate !== lastDate;
          lastDate = currentDate;

          return (
            <div key={m.id}>

              {/* ✅ DATE SEPARATOR */}
              {showDate && (
                <div className="text-center my-3">
                  <span className="bg-gray-200 text-xs px-3 py-1 rounded-full">
                    {currentDate}
                  </span>
                </div>
              )}

              {/* ✅ MESSAGE ROW */}
              <div
                className={`flex ${
                  m.sender === "admin"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[65%] px-3 py-2 rounded-lg text-sm shadow ${
                    m.sender === "admin"
                      ? "bg-green-500 text-white rounded-br-none"
                      : "bg-gray-100 text-black rounded-bl-none"
                  }`}
                >
                  {/* MESSAGE TEXT */}
                  <div>{m.message}</div>

                  {/* USER LABEL */}
                  {m.sender === "user" && (
                    <div className="text-[10px] text-gray-500 mt-1">
                      user
                    </div>
                  )}

                  {/* TIME */}
                  <div className="text-[10px] text-gray-400 text-right mt-1">
                    {formatTime(m.created_at)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      </div>

      {/* 🔥 INPUT BOX (FIXED) */}
      <div className="flex-shrink-0 p-3 border-t flex gap-2 bg-white">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 border rounded-full px-4 py-2 outline-none"
          placeholder="Type a message"
        />

        <button
          onClick={sendMessage}
          className="bg-[#9f2089] hover:bg-[#7d1a6b] text-white px-4 py-2 rounded-md font-medium transition"
        >
          Send
        </button>
      </div>

    </div>
  );
}