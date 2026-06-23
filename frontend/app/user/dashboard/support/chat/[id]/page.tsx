"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function UserChat() {
  const { id } = useParams();

  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");

  const fetchChat = async () => {
    const res = await fetch(
      `http://localhost:5000/api/tickets/chat/${id}`
    );
    const data = await res.json();
    setMessages(data.data || []);
  };

  useEffect(() => {
    fetchChat();
    const interval = setInterval(fetchChat, 2000);
    return () => clearInterval(interval);
  }, []);

  const sendMessage = async () => {
    if (!text.trim()) return;

    await fetch("http://localhost:5000/api/tickets/chat/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ticket_id: id,
        message: text,
        sender: "user",
      }),
    });

    setText("");
    fetchChat();
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleString([], {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "short",
    });
  };

  // 🔥 DATE FORMAT
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString();
  };

  let lastDate = "";

  return (
    // 🔥 CHANGE 1: BACKGROUND WHITE
    <div className="h-[calc(100vh-120px)] flex flex-col bg-white border">

      {/* HEADER */}
      <div className=" text-black p-3 font-semibold">
        Support Chat
      </div>

      {/* MESSAGE AREA */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">

        {messages.map((m) => {
          const currentDate = formatDate(m.created_at);
          const showDate = currentDate !== lastDate;
          lastDate = currentDate;

          return (
            <div key={m.id}>

              {/* 🔥 CHANGE 2: DATE CENTER */}
              {showDate && (
                <div className="text-center my-3">
                  <span className="bg-gray-200 text-xs px-3 py-1 rounded-full">
                    {currentDate}
                  </span>
                </div>
              )}

              <div
                className={`flex ${
                  m.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[65%] px-3 py-2 rounded-lg text-sm shadow ${
                    m.sender === "user"
                      ? "bg-gray-500 text-white rounded-br-none"
                      : "bg-white text-black rounded-bl-none"
                  }`}
                >
                  <div>{m.message}</div>

                  {m.sender === "admin" && (
                    <div className="text-[10px] text-gray-500 mt-1">
                      admin
                    </div>
                  )}

                  <div className="text-[10px] text-gray-400 text-right mt-1">
                    {formatTime(m.created_at)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

      </div>

      {/* INPUT */}
      <div className="bg-white p-3 flex gap-2 border-t">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 border rounded-full px-4 py-2 outline-none"
          placeholder="Type a message"
        />

        <button
          onClick={sendMessage}
          className="bg-green-600 text-white px-4 py-2 rounded-full"
        >
          Send
        </button>
      </div>

    </div>
  );
}