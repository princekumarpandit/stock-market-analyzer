// src/utils/api.js

export async function fetchStockData(symbol, interval = "1h") {
  const API_KEY = "05ec7473af3147389eec55611f7e0dea";

  const url = `https://api.twelvedata.com/time_series?symbol=${symbol}&interval=${interval}&outputsize=100&apikey=${API_KEY}`;

  const response = await fetch(url);
  const data = await response.json();

  // Handle API error
  if (data.status === "error") {
    throw new Error(data.message);
  }

  // Format data for charts
  return data.values.map(item => ({
    date: item.datetime,
    open: Number(item.open),
    high: Number(item.high),
    low: Number(item.low),
    close: Number(item.close),
    volume: Number(item.volume || 0),
  }));
}
