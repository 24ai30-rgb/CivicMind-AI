import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { useAI } from "../context/AIContext";

export default function AIInsights() {
  const [complaint, setComplaint] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const { setAIData } = useAI();

  const analyzeComplaint = async () => {
    if (!complaint.trim()) {
      alert("Please enter a complaint.");
      return;
    }

    setLoading(true);
    setAnalysis(null);

    try {
      const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY,
      });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
You are an AI Assistant for a Smart City Complaint Portal.

Analyze the following complaint.

Complaint:
${complaint}

Return ONLY valid JSON.

{
  "category":"",
  "severity":"",
  "priority":"",
  "department":"",
  "estimated_resolution":"",
  "suggestion":""
}
`,
      });

      let text = response.text.trim();

      text = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const data = JSON.parse(text);

      // Save original complaint for Report Form
      data.description = complaint;

      // Auto-generate title
      data.title = `${data.category || "Civic"} Issue`;

      // Save to Context
      setAIData(data);

      // Show AI Analysis
      setAnalysis(data);

    } catch (err) {
      console.error(err);
      alert("Gemini Error: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#1E293B] rounded-xl p-6 mt-6 shadow-lg">

      <h2 className="text-3xl font-bold text-white mb-5">
        🤖 AI Insights
      </h2>

      <textarea
        rows={5}
        value={complaint}
        onChange={(e) => setComplaint(e.target.value)}
        placeholder="Describe the issue..."
        className="w-full bg-slate-700 text-white rounded-xl p-4 outline-none"
      />

      <button
        onClick={analyzeComplaint}
        disabled={loading}
        className="mt-5 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:scale-105 transition"
      >
        {loading ? "Analyzing..." : "Analyze with Gemini"}
      </button>

      {analysis && (
        <div className="mt-8 grid gap-4">

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-red-400 font-bold">
              🚨 Severity
            </h3>
            <p>{analysis.severity}</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-yellow-400 font-bold">
              📂 Category
            </h3>
            <p>{analysis.category}</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-green-400 font-bold">
              🏢 Department
            </h3>
            <p>{analysis.department}</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-orange-400 font-bold">
              ⚡ Priority
            </h3>
            <p>{analysis.priority}</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-cyan-400 font-bold">
              ⏱ Estimated Resolution
            </h3>
            <p>{analysis.estimated_resolution}</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-purple-400 font-bold">
              💡 Suggestion
            </h3>
            <p>{analysis.suggestion}</p>
          </div>

        </div>
      )}

    </div>
  );
}