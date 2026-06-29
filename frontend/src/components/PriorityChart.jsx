import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";

export default function PriorityChart() {
  const [data, setData] = useState([]);

  const COLORS = [
    "#22C55E", // Low
    "#F59E0B", // Medium
    "#EF4444", // High
    "#7C3AED", // Urgent
  ];

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const reports = snapshot.docs.map((doc) => doc.data());

        const counts = {
          Low: 0,
          Medium: 0,
          High: 0,
          Urgent: 0,
        };

        reports.forEach((report) => {
          const priority = report.priority || "Low";

          if (counts.hasOwnProperty(priority)) {
            counts[priority]++;
          }
        });

        setData([
          { name: "Low", value: counts.Low },
          { name: "Medium", value: counts.Medium },
          { name: "High", value: counts.High },
          { name: "Urgent", value: counts.Urgent },
        ]);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-[#1E293B] rounded-2xl shadow-xl p-6">

      <h2 className="text-2xl font-bold text-white mb-6">
        ⚡ Reports by Priority
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <BarChart data={data}>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#475569"
          />

          <XAxis
            dataKey="name"
            stroke="#fff"
          />

          <YAxis stroke="#fff" />

          <Tooltip />

          <Bar
            dataKey="value"
            radius={[10, 10, 0, 0]}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Bar>

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}