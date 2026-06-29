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

export default function StatusChart() {
  const [data, setData] = useState([]);

  const COLORS = [
    "#F59E0B",
    "#3B82F6",
    "#22C55E",
  ];

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const reports = snapshot.docs.map((doc) => doc.data());

        const counts = {
          Pending: 0,
          "In Progress": 0,
          Resolved: 0,
        };

        reports.forEach((report) => {
          const status = report.status || "Pending";

          if (counts[status] !== undefined) {
            counts[status]++;
          }
        });

        setData([
          {
            name: "Pending",
            value: counts.Pending,
          },
          {
            name: "In Progress",
            value: counts["In Progress"],
          },
          {
            name: "Resolved",
            value: counts.Resolved,
          },
        ]);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="glass-card p-6 fade-up">

      <div className="mb-6">

        <h2 className="text-2xl glow-title">
          📈 Reports by Status
        </h2>

        <p className="text-gray-400 mt-2">
          Live complaint status distribution.
        </p>

      </div>

      <ResponsiveContainer
        width="100%"
        height={380}
      >

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={130}
            paddingAngle={5}
            animationDuration={1600}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
          >

            {data.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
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
            wrapperStyle={{
              color: "#CBD5E1",
            }}
          />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}