import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";

export default function AnalyticsOverview() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    progress: 0,
    resolved: 0,
    high: 0,
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const reports = snapshot.docs.map((doc) => doc.data());

        let pending = 0;
        let progress = 0;
        let resolved = 0;
        let high = 0;

        reports.forEach((report) => {
          if (report.status === "Pending") pending++;
          if (report.status === "In Progress") progress++;
          if (report.status === "Resolved") resolved++;

          if (
            report.priority === "High" ||
            report.priority === "Urgent"
          ) {
            high++;
          }
        });

        setStats({
          total: reports.length,
          pending,
          progress,
          resolved,
          high,
        });
      }
    );

    return () => unsubscribe();
  }, []);

  const cards = [
    {
      title: "Total Reports",
      value: stats.total,
      color: "bg-blue-600",
      icon: "📋",
    },
    {
      title: "Pending",
      value: stats.pending,
      color: "bg-yellow-500",
      icon: "⏳",
    },
    {
      title: "In Progress",
      value: stats.progress,
      color: "bg-cyan-600",
      icon: "🚧",
    },
    {
      title: "Resolved",
      value: stats.resolved,
      color: "bg-green-600",
      icon: "✅",
    },
    {
      title: "High Priority",
      value: stats.high,
      color: "bg-red-600",
      icon: "🚨",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.color} rounded-2xl p-6 shadow-xl`}
        >
          <div className="text-4xl">
            {card.icon}
          </div>

          <h3 className="mt-4 text-lg font-semibold">
            {card.title}
          </h3>

          <p className="text-4xl font-bold mt-3">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}