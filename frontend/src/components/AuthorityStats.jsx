import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";

export default function AuthorityStats() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    progress: 0,
    resolved: 0,
    urgent: 0,
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const reports = snapshot.docs.map((doc) => doc.data());

        let pending = 0;
        let progress = 0;
        let resolved = 0;
        let urgent = 0;

        reports.forEach((report) => {
          const status = report.status || "Pending";
          const priority = report.priority || "";

          if (status === "Pending") pending++;
          if (status === "In Progress") progress++;
          if (status === "Resolved") resolved++;

          if (
            priority === "High" ||
            priority === "Urgent"
          ) {
            urgent++;
          }
        });

        setStats({
          total: reports.length,
          pending,
          progress,
          resolved,
          urgent,
        });
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mb-8">

      <div className="bg-blue-600 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-semibold">
          Total Reports
        </h3>

        <p className="text-4xl font-bold mt-3">
          {stats.total}
        </p>
      </div>

      <div className="bg-yellow-500 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-semibold">
          Pending
        </h3>

        <p className="text-4xl font-bold mt-3">
          {stats.pending}
        </p>
      </div>

      <div className="bg-cyan-600 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-semibold">
          In Progress
        </h3>

        <p className="text-4xl font-bold mt-3">
          {stats.progress}
        </p>
      </div>

      <div className="bg-green-600 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-semibold">
          Resolved
        </h3>

        <p className="text-4xl font-bold mt-3">
          {stats.resolved}
        </p>
      </div>

      <div className="bg-red-600 rounded-xl p-5 shadow-lg">
        <h3 className="text-lg font-semibold">
          High Priority
        </h3>

        <p className="text-4xl font-bold mt-3">
          {stats.urgent}
        </p>
      </div>

    </div>
  );
}