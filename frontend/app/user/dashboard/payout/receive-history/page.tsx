"use client";

import { useEffect, useState } from "react";

export default function ReceiveHistory() {
  const [data, setData] = useState<any[]>([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(
      `http://localhost:5000/api/transaction/received/${userId}`
    );
    const d = await res.json();
    setData(d);
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-4">📥 Received History</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>#</th>
            <th>From User</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {data.map((r, i) => (
            <tr key={r.id}>
              <td>{i + 1}</td>
              <td>{r.from_user_id}</td>
              <td>₹{r.amount}</td>
              <td>
                {new Date(r.created_at).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.length === 0 && (
        <p className="text-center p-4 text-gray-500">
          No received history ❌
        </p>
      )}
    </div>
  );
}