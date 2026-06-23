"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function WithdrawPage() {
  const router = useRouter();

  const [amount, setAmount] = useState<number | "">("");
  const [balance, setBalance] = useState(0);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const MIN_AMOUNT = 100;

  // 🔥 LOAD USER + BALANCE
 useEffect(() => {
  const id = localStorage.getItem("userId");
  console.log("User ID:", id);

  setUserId(id);

  if (id) {
    fetch(`http://127.0.0.1:5000/api/wallet/earning/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("API not working");
        }
        return res.json();
      })
      .then((data) => {
        console.log("Balance:", data);
        setBalance(data.balance || 0);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setBalance(0);
      });
  }
}, []);


  // 🔥 WITHDRAW REQUEST
  const handleWithdraw = async () => {
  try {
    setLoading(true);

    const res = await fetch(
      "http://localhost:5000/api/withdraw/request",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: Number(userId),
          amount: Number(amount),
        }),
      }
    );

    const text = await res.text();
    console.log("Response:", text);

    let data;

    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error("❌ Not JSON, backend HTML:", text);
      alert("Server error ❌");
      return;
    }

    if (!res.ok) {
      throw new Error(data.message || "Failed");
    }

    alert(data.message || "Request sent ✅");

  } catch (err) {
    console.error("Withdraw Error:", err);
    alert("Something went wrong ❌");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="pt-6 px-4 w-full overflow-x-hidden">

      <div className="w-full max-w-xl flex flex-col gap-4">

        {/* 🔥 HEADER */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-[#9f2089]">
            Withdraw
          </h2>

          {/* HISTORY BUTTON */}
          <button
            onClick={() =>
              router.push("/user/dashboard/payout/withdraw/history")
            }
            className="text-xs bg-gray-200 px-3 py-1 rounded"
          >
            History
          </button>
        </div>

        {/* 💰 BALANCE */}
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500">
            Available Balance
          </p>
          <h3 className="text-2xl font-bold text-[#9f2089]">
            ₹ {balance}
          </h3>
        </div>

        {/* 💸 INPUT */}
        <div className="space-y-3">
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) =>
              setAmount(Number(e.target.value))
            }
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#9f2089]"
          />

          <p className="text-xs text-gray-500">
            Minimum Withdraw ₹{MIN_AMOUNT}
          </p>

          {/* 🚀 BUTTON */}
          <button
            onClick={handleWithdraw}
            disabled={loading}
            className="w-full bg-[#9f2089] text-white py-2 rounded-lg hover:bg-[#7c186d] transition"
          >
            {loading ? "Processing..." : "Request Withdraw"}
          </button>
        </div>

      </div>
    </div>
  );
}