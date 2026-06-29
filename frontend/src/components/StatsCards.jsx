import { useEffect, useState } from "react";

import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

import {
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function StatsCards() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    resolved: 0,
    high: 0,
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const reports = snapshot.docs.map((doc) => doc.data());

        setStats({
          total: reports.length,
          pending: reports.filter(
            (r) => r.status === "Pending"
          ).length,
          resolved: reports.filter(
            (r) => r.status === "Resolved"
          ).length,
          high: reports.filter(
            (r) =>
              r.priority === "High" ||
              r.priority === "Urgent"
          ).length,
        });
      }
    );

    return () => unsubscribe();
  }, []);

  const cards = [
    {
      title: "Total Reports",
      value: stats.total,
      icon: <FaClipboardList />,
      color: "from-blue-600 to-cyan-500",
    },
    {
      title: "Pending",
      value: stats.pending,
      icon: <FaClock />,
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "Resolved",
      value: stats.resolved,
      icon: <FaCheckCircle />,
      color: "from-green-600 to-emerald-500",
    },
    {
      title: "High Priority",
      value: stats.high,
      icon: <FaExclamationTriangle />,
      color: "from-red-600 to-pink-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`bg-gradient-to-r ${card.color} rounded-2xl p-6 shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300`}
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-white/80 text-sm">
                {card.title}
              </p>

              <h2 className="text-4xl font-bold mt-3 text-white">
                {card.value}
              </h2>
            </div>

            <div className="text-5xl text-white/80">
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}