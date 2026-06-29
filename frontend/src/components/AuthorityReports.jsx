import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import toast from "react-hot-toast";
import { sendStatusEmail } from "../services/emailService";

export default function AuthorityReports({ filters }) {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "reports"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setReports(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const updateStatus = async (report, status) => {
    try {
      await updateDoc(
        doc(db, "reports", report.id),
        {
          status,
        }
      );

      if (report.email) {
        await sendStatusEmail({
          user_name: report.title,
          user_email: report.email,
          report_id: report.reportId,
          status,
          department: report.department,
          priority: report.priority,
        });
      }

      toast.success("Status Updated");

    } catch (err) {
      console.log(err);
      toast.error("Update Failed");
    }
  };

  const deleteReport = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this report?"
    );

    if (!confirmDelete) return;

    try {

      await deleteDoc(doc(db, "reports", id));

      toast.success("Report Deleted");

    } catch (err) {

      console.log(err);

      toast.error("Delete Failed");

    }

  };

  const filteredReports = reports.filter(
    (report) => {

      if (!filters) return true;

      let statusMatch = true;
      let priorityMatch = true;

      if (
        filters.status &&
        filters.status !== "All"
      ) {
        statusMatch =
          report.status === filters.status;
      }

      if (
        filters.priority &&
        filters.priority !== "All"
      ) {
        priorityMatch =
          report.priority === filters.priority;
      }

      return statusMatch && priorityMatch;

    }
  );  return (
    <div className="space-y-6">

      {filteredReports.length === 0 && (
        <div className="bg-slate-800 rounded-xl p-6 text-center text-gray-300">
          No Reports Found
        </div>
      )}

      {filteredReports.map((report) => (
        <div
          key={report.id}
          className="bg-[#1E293B] rounded-xl shadow-xl p-6"
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-2xl font-bold text-white">
                {report.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {report.description}
              </p>

            </div>

            <span
              className={`px-4 py-2 rounded-full font-bold ${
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

          <div className="grid md:grid-cols-2 gap-4 mt-5 text-gray-300">

            <p>
              <strong>🆔 Report ID:</strong>{" "}
              <span className="text-cyan-400 font-bold">
                {report.reportId || "N/A"}
              </span>
            </p>

            <p>
              <strong>📧 Email:</strong>{" "}
              {report.email || "Not Available"}
            </p>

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
              <strong>⏱ Estimated Resolution:</strong>{" "}
              {report.estimated_resolution}
            </p>

            <p>
              <strong>📍 Latitude:</strong>{" "}
              {report.latitude ?? "N/A"}
            </p>

            <p>
              <strong>📍 Longitude:</strong>{" "}
              {report.longitude ?? "N/A"}
            </p>

            <p>
              <strong>📅 Created:</strong>{" "}
              {report.createdAt?.toDate
                ? report.createdAt
                    .toDate()
                    .toLocaleString()
                : "Just now"}
            </p>

          </div>

          <div className="mt-4">

            <h4 className="font-bold text-white mb-2">
              💡 AI Suggestion
            </h4>

            <p className="text-gray-300 whitespace-pre-wrap">
              {report.suggestion}
            </p>

          </div>

          <div className="flex flex-wrap gap-4 mt-6">

            <select
              value={report.status}
              onChange={(e) =>
                updateStatus(
                  report,
                  e.target.value
                )
              }
              className="bg-slate-700 text-white p-3 rounded-lg"
            >
              <option value="Pending">
                Pending
              </option>

              <option value="In Progress">
                In Progress
              </option>

              <option value="Resolved">
                Resolved
              </option>

            </select>

            <button
              onClick={() =>
                deleteReport(report.id)
              }
              className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg font-semibold"
            >
              🗑 Delete
            </button>

          </div>

        </div>
      ))}

    </div>
  );
}