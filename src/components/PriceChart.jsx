import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  Legend,
} from "recharts";

export default function PriceChart({ data }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold mb-2 dark:text-white">
        Price & Volume
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={data}>
          <XAxis dataKey="date" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />

          <Area
            yAxisId="left"
            type="monotone"
            dataKey="close"
            stroke="#10b981"
            fillOpacity={0.3}
            fill="#10b981"
          />

          <Bar
            yAxisId="right"
            dataKey="volume"
            barSize={35}
            fill="#3b82f6"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
