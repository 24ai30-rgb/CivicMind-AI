import { useState } from "react";
import {
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/firebase";
import toast from "react-hot-toast";

export default function TrackComplaint() {
  const [reportId, setReportId] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  const trackComplaint = async () => {
    if (!reportId.trim()) {
      toast.error("Enter Report ID");
      return;
    }

    setLoading(true);

    try {
      const q = query(
        collection(db, "reports"),
        where("reportId", "==", reportId)
      );

      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        toast.error("Complaint Not Found");
        setReport(null);
        setLoading(false);
        return;
      }

      const data = snapshot.docs[0].data();

      setReport(data);

      toast.success("Complaint Found");
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#1E293B] rounded-2xl shadow-xl p-6">

      <h2 className="text-3xl font-bold mb-6">
        🔍 Track Complaint
      </h2>

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Enter Report ID"
          value={reportId}
          onChange={(e) =>
            setReportId(e.target.value)
          }
          className="flex-1 p-4 rounded-xl bg-slate-700 text-white outline-none"
        />

        <button
          onClick={trackComplaint}
          className="bg-blue-600 hover:bg-blue-700 px-6 rounded-xl font-bold"
        >
          {loading ? "Searching..." : "Track"}
        </button>

      </div>

      {report && (

        <div className="mt-8 bg-slate-800 rounded-xl p-6">

          <h3 className="text-2xl font-bold mb-5">
            Complaint Details
          </h3>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <p className="text-gray-400">
                Report ID
              </p>

              <p className="font-bold">
                {report.reportId}
              </p>
            </div>

            <div>
              <p className="text-gray-400">
                Title
              </p>

              <p className="font-bold">
                {report.title}
              </p>
            </div>

            <div>
              <p className="text-gray-400">
                Category
              </p>

              <p>{report.category}</p>
            </div>

            <div>
              <p className="text-gray-400">
                Department
              </p>

              <p>{report.department}</p>
            </div>

            <div>
              <p className="text-gray-400">
                Priority
              </p>

              <p>{report.priority}</p>
            </div>

            <div>
              <p className="text-gray-400">
                Severity
              </p>

              <p>{report.severity}</p>
            </div>

            <div>
              <p className="text-gray-400">
                Status
              </p>

              <span
                className={`px-4 py-2 rounded-full font-bold
                ${
                  report.status === "Resolved"
                    ? "bg-green-600"
                    : report.status ===
                      "In Progress"
                    ? "bg-yellow-500 text-black"
                    : "bg-red-600"
                }`}
              >
                {report.status}
              </span>
            </div>

            <div>
              <p className="text-gray-400">
                Estimated Resolution
              </p>

              <p>
                {report.estimated_resolution}
              </p>
            </div>

          </div>

          <div className="mt-6">

            <p className="text-gray-400">
              AI Suggestion
            </p>

            <div className="bg-slate-700 rounded-xl p-4 mt-2">
              {report.suggestion}
            </div>

          </div>

        </div>

      )}

    </div>
  );
}