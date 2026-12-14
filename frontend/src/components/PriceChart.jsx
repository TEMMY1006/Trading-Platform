
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const chartData = [
  { time: "09:00", price: 64000 },
  { time: "10:00", price: 64500 },
  { time: "11:00", price: 63800 },
  { time: "12:00", price: 65200 },
  { time: "13:00", price: 64900 },
  { time: "14:00", price: 66100 },
  { time: "15:00", price: 67250 },
  { time: "16:00", price: 66800 },
  { time: "17:00", price: 67500 }
];

export default function PriceChart() {
  return (
    <section className="chart-card">
      <div className="section-heading">
        <div>
          <h2>Bitcoin Price Chart</h2>
          <p>Illustrative sample data · USD</p>
        </div>

        <span className="chart-period">1D</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3878f5" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#3878f5" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#263449"
            />

            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8998ad", fontSize: 12 }}
            />

            <YAxis
              domain={["dataMin - 1000", "dataMax + 1000"]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8998ad", fontSize: 12 }}
              width={75}
            />

            <Tooltip
              contentStyle={{
                background: "#111d30",
                border: "1px solid #263449",
                borderRadius: "10px",
                color: "#ffffff"
              }}
              formatter={(value) => [
                `$${Number(value).toLocaleString("en-US")}`,
                "Sample price"
              ]}
            />

            <Area
              type="monotone"
              dataKey="price"
              stroke="#3878f5"
              strokeWidth={3}
              fill="url(#priceGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
