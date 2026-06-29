import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { getReports } from "../services/analyticsService";

export default function AIAnalytics() {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");

  const generateAnalytics = async () => {
    setLoading(true);

    try {
      const reports = await getReports();

      if (reports.length === 0) {
        setSummary("No reports available.");
        setLoading(false);
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY,
      });

      const prompt = `
You are an AI Smart City Analytics Assistant.

Below is the complaint data from a Smart City Portal.

${JSON.stringify(reports, null, 2)}

Generate a professional analytics report.

Include:

📊 Total Complaints

📂 Most Common Category

🚨 High Priority Complaints

🏢 Department with Maximum Complaints

📈 Complaint Trends

⚠ Major Problems

💡 Recommendations for Authorities

Write in clear professional English with headings.
`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      setSummary(response.text);
    } catch (err) {
      console.error(err);
      setSummary("Failed to generate AI Analytics.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#1E293B] rounded-2xl shadow-xl p-6">

      <h2 className="text-3xl font-bold text-white mb-6">
        🤖 AI Analytics Assistant
      </h2>

      <button
        onClick={generateAnalytics}
        disabled={loading}
        className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-xl text-white font-bold hover:scale-105 transition"
      >
        {loading ? "Generating..." : "Generate AI Analytics"}
      </button>

      {summary && (
        <div className="mt-8 bg-slate-800 rounded-xl p-5 border border-slate-700">

          <h3 className="text-xl font-bold text-cyan-400 mb-4">
            AI Summary
          </h3>

          <pre className="whitespace-pre-wrap text-gray-200 leading-7">
            {summary}
          </pre>

        </div>
      )}

    </div>
  );
}