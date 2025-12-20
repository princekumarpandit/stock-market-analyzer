import React from "react";

function formatNumber(n) {
  return typeof n === "number" ? n.toFixed(2) : n;
}

export default function CandleChart({ data = [] }) {
  // Simple SVG renderer: fixed viewBox width, responsive by using width="100%"
  const vw = 1000;
  const vh = 350;

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold mb-2 dark:text-white">
          Candlestick Chart
        </h2>
        <div className="text-sm text-gray-500 dark:text-gray-400">No data</div>
      </div>
    );
  }

  const lows = data.map((d) => d.low);
  const highs = data.map((d) => d.high);
  const min = Math.min(...lows);
  const max = Math.max(...highs);
  const padding = (max - min) * 0.1 || 1;
  const yMin = min - padding;
  const yMax = max + padding;

  const getY = (value) => {
    const t = (value - yMin) / (yMax - yMin);
    return vh - t * vh; // SVG y: 0 at top
  };

  const step = vw / data.length;
  const candleWidth = Math.max(2, step * 0.6);

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold mb-2 dark:text-white">Candlestick Chart</h2>

      <div style={{ width: "100%", height: vh }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${vw} ${vh}`}>
          {/* grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => {
            const y = t * vh;
            const value = yMax - (t * (yMax - yMin));
            return (
              <g key={t}>
                <line x1={0} y1={y} x2={vw} y2={y} stroke="#e5e7eb" opacity={0.4} />
                <text x={4} y={y - 4} fontSize={10} fill="#6b7280">
                  {formatNumber(value)}
                </text>
              </g>
            );
          })}

          {data.map((d, i) => {
            const x = i * step + step / 2;
            const highY = getY(d.high);
            const lowY = getY(d.low);
            const openY = getY(d.open);
            const closeY = getY(d.close);
            const bodyTop = Math.min(openY, closeY);
            const bodyHeight = Math.max(1, Math.abs(closeY - openY));
            const color = d.close >= d.open ? "#10b981" : "#ef4444";

            return (
              <g key={d.date || i}>
                {/* wick */}
                <line x1={x} y1={highY} x2={x} y2={lowY} stroke={color} strokeWidth={1} />
                {/* body */}
                <rect
                  x={x - candleWidth / 2}
                  y={bodyTop}
                  width={candleWidth}
                  height={bodyHeight}
                  fill={color}
                  stroke={color}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
