"use client";

export default function PairControlPage() {

  const runActivation = async () => {
    try {
      alert("Clicked Activation");

      const res = await fetch("http://localhost:5000/api/pairs/run-activation", {
        method: "POST",
      });

      const data = await res.json();

      console.log(data);

      alert("Activation Pair Generated");
    } catch (err) {
      console.error(err);
      alert("Activation Error");
    }
  };

  const runPurchase = async () => {
    try {
      alert("Clicked Purchase");

      const res = await fetch("http://localhost:5000/api/pairs/run-purchase", {
        method: "POST",
      });

      const data = await res.json();

      console.log(data);

      alert("Purchase Pair Generated");
    } catch (err) {
      console.error(err);
      alert("Purchase Error");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-[#9f2089] mb-6">Pair Control</h1>

      <div className="grid md:grid-cols-2 gap-4">

        <button
          onClick={runActivation}
          className="bg-blue-600 text-white p-4 rounded-xl"
        >
          Run Activation Pair
        </button>

        <button
          onClick={runPurchase}
          className="bg-green-600 text-white p-4 rounded-xl"
        >
          Run Purchase Pair
        </button>

      </div>
    </div>
  );
}