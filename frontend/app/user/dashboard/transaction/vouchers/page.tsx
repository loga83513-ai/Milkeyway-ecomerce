"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function InternalTransfer() {
  const [amount, setAmount] = useState<number | "">("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);
  const [balance, setBalance] = useState(0);

 
  const router = useRouter();

  // ✅ LOAD USER + BALANCE
  useEffect(() => {
    const id = localStorage.getItem("userId");

    if (!id) return;

    setUserId(id);

    fetch(`http://localhost:5000/api/wallet/earning/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setBalance(data.balance || 0);
      })
      .catch((err) => console.error("Balance error:", err));
  }, []);

  // ✅ FETCH HISTORY
  

  // ✅ SEND OTP
  const sendOTP = async () => {
  try {
    if (!userId) {
      alert("User not loaded ❌");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      alert("Enter valid amount ❌");
      return;
    }

    if (Number(amount) > balance) {
      alert("Insufficient balance ❌");
      return;
    }

    setLoading(true);

    const res = await fetch("http://localhost:5000/api/transaction/send-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId }),
    });

    const data = await res.json();
    alert(data.message);

    if (res.ok) {
      setStep(2);
    }

  } catch (err) {
    console.error(err);
    alert("OTP send failed ❌");
  } finally {
    setLoading(false); // 🔥 important
  }
};

  // ✅ VERIFY + TRANSFER
 const verifyTransfer = async () => {
  try {
    setLoading(true);

    const res = await fetch(
      "http://localhost:5000/api/transaction/internal-transfer",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
  userId,
  amount: Number(amount),
  otp,
}),
      }
    );

    const data = await res.json();

    alert(data.message);

    if (res.ok) {
      setStep(1);
      setAmount("");
      setOtp("");

      // 🔥 refresh balance
      const balanceRes = await fetch(
        `http://localhost:5000/api/wallet/earning/${userId}`
      );
      const balanceData = await balanceRes.json();

      setBalance(balanceData.balance || 0);
    }

  } catch (err) {
    console.error("TRANSFER ERROR:", err);
    alert("Something went wrong ❌");
  } finally {
    setLoading(false); // 🔥 THIS LINE FIXES STUCK ISSUE
  }
};

  return (
  <div className="max-w-md p-2">

    {/* TITLE */}
    <div className="text-left">
      <h2 className="text-2xl font-bold text-[#9f2089] mb-1">
        Internal Transfer
      </h2>
      <p className="text-gray-500 text-sm">
        Transfer your earnings securely
      </p>

      <button
        onClick={() => router.push("/user/dashboard/internal-history")}
        className="text-blue-600 text-sm underline mt-2 block"
      >
        View History
      </button>
    </div>

    {/* STEP BAR */}
    <div className="flex gap-2 mt-4 mb-6">
      <div className={`h-2 w-10 rounded ${step >= 1 ? "bg-[#9f2089]" : "bg-gray-300"}`} />
      <div className={`h-2 w-10 rounded ${step >= 2 ? "bg-[#9f2089]" : "bg-gray-300"}`} />
    </div>

    {/* STEP 1 */}
    {step === 1 && (
      <div className="space-y-4">
        <div className="text-sm text-gray-600">
          💰 Available Balance:{" "}
          <span className="font-bold text-[#9f2089]">₹{balance}</span>
        </div>

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value === "" ? "" : Number(e.target.value))
          }
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#9f2089]"
        />

        <button
          onClick={sendOTP}
          disabled={loading}
          className="w-full bg-[#9f2089] text-white py-2 rounded-lg"
        >
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>
      </div>
    )}

    {/* STEP 2 */}
    {step === 2 && (
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400"
        />

        <button
          onClick={verifyTransfer}
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded-lg"
        >
          {loading ? "Processing..." : "Verify & Transfer"}
        </button>
      </div>
    )}
  </div>
);
}