import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

export default function TrendChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const reports = snapshot.docs.map((doc) => doc.data());

        const dailyCounts = {};

        reports.forEach((report) => {
          let date = "Unknown";

          if (report.createdAt?.toDate) {
            date = report.createdAt
              .toDate()
              .toLocaleDateString();
          }

          dailyCounts[date] =
            (dailyCounts[date] || 0) + 1;
        });

        const chartData = Object.keys(dailyCounts)
          .sort((a, b) => new Date(a) - new Date(b))
          .map((date) => ({
            date,
            reports: dailyCounts[date],
          }));

        setData(chartData);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="glass-card p-6 fade-up">

      <div className="mb-6">

        <h2 className="text-2xl glow-title">
          📈 Daily Complaint Trend
        </h2>

        <p className="text-gray-400 mt-2">
          Daily complaint growth and reporting activity.
        </p>

      </div>

      <ResponsiveContainer
        width="100%"
        height={380}
      >

        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            left: 0,
            bottom: 10,
          }}
        >

          <CartesianGrid
            strokeDasharray="4 4"
            stroke="#334155"
          />

          <XAxis
            dataKey="date"
            stroke="#CBD5E1"
            tickLine={false}
          />

          <YAxis
            stroke="#CBD5E1"
            tickLine={false}
          />

          <Tooltip
            contentStyle={{
              background: "#1E293B",
              border: "none",
              borderRadius: "12px",
              color: "#fff",
            }}
          />

          <Legend />

          <Line
            type="monotone"
            dataKey="reports"
            stroke="#38BDF8"
            strokeWidth={4}
            dot={{
              r: 5,
              fill: "#38BDF8",
            }}
            activeDot={{
              r: 8,
            }}
            animationDuration={1800}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}