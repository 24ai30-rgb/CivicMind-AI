import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function CategoryChart() {
  const [data, setData] = useState([]);

  const COLORS = [
    "#3B82F6",
    "#06B6D4",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#EC4899",
    "#14B8A6",
  ];

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const reports = snapshot.docs.map((doc) => doc.data());

        const counts = {};

        reports.forEach((report) => {
          const category = report.category || "Other";
          counts[category] = (counts[category] || 0) + 1;
        });

        const chartData = Object.keys(counts).map((key) => ({
          name: key,
          value: counts[key],
        }));

        setData(chartData);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="glass-card p-6 fade-up">

      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl glow-title">
            📂 Reports by Category
          </h2>

          <p className="text-gray-400 mt-2">
            Distribution of complaints across categories.
          </p>

        </div>

      </div>

      <ResponsiveContainer width="100%" height={380}>

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={130}
            paddingAngle={4}
            animationBegin={0}
            animationDuration={1500}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
                stroke="#0F172A"
                strokeWidth={2}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              background: "#1E293B",
              border: "none",
              borderRadius: "12px",
              color: "#fff",
            }}
          />

          <Legend
            verticalAlign="bottom"
            height={36}
            wrapperStyle={{
              color: "#CBD5E1",
            }}
          />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}