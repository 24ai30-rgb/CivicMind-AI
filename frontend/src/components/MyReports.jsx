import { useEffect, useState } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

export default function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "reports"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setReports(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-[#1E293B] rounded-2xl shadow-xl p-6 mt-8">

      <h2 className="text-3xl font-bold text-white mb-6">
        📋 My Reports
      </h2>

      {loading && (
        <p className="text-slate-300">
          Loading reports...
        </p>
      )}

      {!loading && reports.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <h3 className="text-xl font-semibold">
            No Reports Found
          </h3>

          <p className="mt-2">
            Submit your first complaint.
          </p>
        </div>
      )}

      <div className="space-y-5">

        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-slate-800 rounded-xl p-5 border border-slate-700"
          >

            <div className="flex justify-between items-center mb-3">

              <h3 className="text-xl font-bold text-white">
                {report.title}
              </h3>

              <span
                className={`px-3 py-1 rounded-full text-sm font-bold
                ${
                  report.status === "Resolved"
                    ? "bg-green-600"
                    : report.status === "In Progress"
                    ? "bg-yellow-500 text-black"
                    : "bg-red-600"
                }`}
              >
                {report.status}
              </span>

            </div>

            <div className="grid md:grid-cols-2 gap-3 text-slate-300">

              <p>
                <strong>📂 Category:</strong>{" "}
                {report.category}
              </p>

              <p>
                <strong>⚡ Priority:</strong>{" "}
                {report.priority}
              </p>

              <p>
                <strong>🏢 Department:</strong>{" "}
                {report.department}
              </p>

              <p>
                <strong>🚨 Severity:</strong>{" "}
                {report.severity}
              </p>

              <p>
                <strong>⏱ Estimated:</strong>{" "}
                {report.estimated_resolution}
              </p>

            </div>

            <div className="mt-4">

              <h4 className="font-bold text-white mb-2">
                📝 Description
              </h4>

              <p className="text-slate-300 whitespace-pre-wrap break-words leading-7">
                {report.description}
              </p>

            </div>

            <div className="mt-4">

              <h4 className="font-bold text-white mb-2">
                💡 AI Suggestion
              </h4>

              <p className="text-slate-300 whitespace-pre-wrap break-words leading-7">
                {report.suggestion}
              </p>

            </div>

            <div className="mt-5 text-sm text-slate-400 border-t border-slate-700 pt-3">

              Created:
              {" "}
              {report.createdAt?.toDate
                ? report.createdAt
                    .toDate()
                    .toLocaleString()
                : "Just now"}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}