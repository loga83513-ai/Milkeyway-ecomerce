"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react"
import { FloatingOutlineInput } from "@/components/ui/floating-outline-input"


export default function TransferPage() {
  const [refId, setRefId] = useState("");
  const [amount, setAmount] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState<string | null>(null);
  const [receiverName, setReceiverName] = useState("");
const [balance, setBalance] = useState(0);
const router = useRouter();

  // ✅ FIX HERE
useEffect(() => {
  const id = localStorage.getItem("userId");
  setUserId(id);

  if (id) {
    fetchBalance(id);
  }
}, []);

  // 🔥 SEND OTP
  const sendOTP = async () => {
    if (Number(amount) < 100) {
  return alert("Minimum transfer is ₹100 ❌");
}

if (Number(amount) > balance) {
  return alert("Insufficient balance ❌");
}
    if (!userId) return alert("User not found ❌");

    const res = await fetch("http://localhost:5000/api/transaction/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });

    const data = await res.json();
    alert(data.message);

    if (res.ok) setStep(2);
  };
// ✅ FETCH RECEIVER NAME
const fetchUserByRefId = async (ref: string) => {
  if (!ref) {
    setReceiverName("");
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/api/users/check-intro/${ref}`);
    const data = await res.json();

    if (data.valid) {
      setReceiverName(data.user.username);
    } else {
      setReceiverName("");
    }
  } catch {
    setReceiverName("");
  }
};
// ✅ FETCH BALANCE
const fetchBalance = async (id: string) => {
  const res = await fetch(`http://localhost:5000/api/wallet/purchase/${id}`);
  const data = await res.json();

  if (res.ok) {
   setBalance(Number(data?.balance ?? data?.pur_wallet ?? 0));
}
};
  // 🔥 VERIFY + TRANSFER
  const transfer = async () => {
    if (!userId) return alert("User not found ❌");

    const res = await fetch(
      "http://localhost:5000/api/transaction/verify-transfer",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          toUserRefId: refId,
          amount,
          otp,
        }),
      }
    );

    const data = await res.json();
    alert(data.message);

    if (res.ok) {
      setStep(1);
      setRefId("");
      setAmount("");
      setOtp("");
    }
  };

  return (
    <div className="pt-6 px-4 w-full overflow-x-hidden">

      {/* 🔥 HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-2xl font-bold text-[#9f2089]">
          Fund Transfer
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => router.push("/user/dashboard/send")}
            className="px-3 py-2 text-sm bg-gray-200 rounded"
          >
            Send
          </button>

          <button
            onClick={() => router.push("/user/dashboard/receive")}
            className="px-3 py-2 text-sm bg-gray-200 rounded"
          >
            Receive
          </button>
        </div>
      </div>

      {/* 🔥 BALANCE */}
      <p className="text-sm text-green-600 mb-4">
        Available Balance: ₹{balance}
      </p>

      {/* 🔥 FORM */}
      <div className="w-full max-w-xl flex flex-col gap-3">

        {step === 1 && (
          <>
            <FloatingOutlineInput
              label="Introducer ID"
              value={refId}
              onChange={(e) => {
                setRefId(e.target.value);
                fetchUserByRefId(e.target.value);
              }}
            />

            {refId && (
              <p className="text-sm">
                {receiverName ? (
                  <span className="text-green-600">
                    Receiver: {receiverName}
                  </span>
                ) : (
                  <span className="text-red-500">
                    Invalid User ID ❌
                  </span>
                )}
              </p>
            )}

            <FloatingOutlineInput
              label="Amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <p className="text-xs text-gray-500">
              Minimum Transfer ₹100
            </p>

            <button
              onClick={sendOTP}
              className="mt-2 bg-[#9f2089] text-white py-2 rounded-md"
            >
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <FloatingOutlineInput
              label="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              onClick={transfer}
              className="bg-green-600 text-white py-2 rounded-md"
            >
              Verify & Transfer
            </button>
          </>
        )}

      </div>
    </div>
  );
}