"use client";

import { useEffect, useState } from "react";

export default function FundHistory() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const res = await fetch(
      `http://localhost:5000/api/fund/user/${user.id}`
    );
    const d = await res.json();
    setData(d);
  };

  return (
    <div className="p-6">
      <h2>Fund Request History</h2>

      <table className="w-full border mt-4">
        <thead className="bg-gray-200">
          <tr>
            <th>ID</th>
            <th>Mode</th>
            <th>Amount</th>
            <th>Txn ID</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.payment_mode}</td>
              <td>{r.amount}</td>
              <td>{r.txn_id}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}