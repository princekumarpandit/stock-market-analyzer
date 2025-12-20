import { useState } from "react";

export default function StockForm({ onSubmit }) {
  const [symbol, setSymbol] = useState("AAPL");

  const submit = (e) => {
    e.preventDefault();
    onSubmit(symbol.toUpperCase());
  };

  return (
    <form onSubmit={submit} className="flex items-center gap-3 mb-4">
      <input
        className="h-14 w-64 border rounded-xl px-4 text-lg dark:bg-gray-900 dark:text-white align-items-center"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        placeholder="Enter stock symbol"
      />

      <button className="px-5 py-3 bg-blue-600 text-white rounded-xl text-lg">
        Load
      </button>
    </form>
  );
}
