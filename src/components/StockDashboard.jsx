import { useState } from "react";
import { fetchStockData } from "../utils/api";
import StockForm from "../components/StockForm";
import PriceChart from "../components/PriceChart";
import CandleChart from "../components/CandleChart";
import ThemeToggle from "../components/ThemeToggle";
import useTheme from "../hooks/useTheme";

export default function StockDashboard() {
  const [data, setData] = useState([]);
  const { theme, toggleTheme } = useTheme();

  const loadStock = async (symbol) => {
    const raw = await fetchStockData(symbol, "1h");

    const formatted = raw.map((item) => ({
      date: item.date,
      open: +item.open,
      high: +item.high,
      low: +item.low,
      close: +item.close,
      volume: +item.volume,
    }));

    setData(formatted.reverse());
  };

  return (
    <div className="w-full h-screen bg-white dark:bg-black">
      <div className="flex justify-center mb-4 p-6">
        <h1 className="text-3xl font-bold dark:text-white text-align-center">
          Stock Market Dashboard
        </h1>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>

      <div className="p-6">
        <StockForm onSubmit={loadStock} />

        {data.length > 0 && (
          <div className="space-y-6">
            <PriceChart data={data} />
            <CandleChart data={data} />
          </div>
        )}
      </div>
    </div>
  );
}


