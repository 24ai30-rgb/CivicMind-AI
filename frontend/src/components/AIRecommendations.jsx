import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { getReports } from "../services/analyticsService";

export default function AIRecommendations() {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState("");

  const generateRecommendations = async () => {
    setLoading(true);

    try {
      const reports = await getReports();

      const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY,
      });

      const prompt = `
You are an AI Smart City Administrator.

Analyze these complaint reports:

${JSON.stringify(reports)}

Return ONLY professional recommendations.

Format:

🚨 Priority Actions

📍 Most Problematic Department

📈 Complaint Trend

⚡ Resource Allocation Suggestions

💡 Improvement Suggestions

Keep response under 250 words.
`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      setRecommendation(response.text);

    } catch (err) {
      console.log(err);
      setRecommendation("Unable to generate recommendations.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#1E293B] rounded-2xl shadow-xl p-6">

      <h2 className="text-3xl font-bold mb-6">
        🤖 AI Smart Recommendations
      </h2>

      <button
        onClick={generateRecommendations}
        disabled={loading}
        className="bg-gradient-to-r from-green-600 to-cyan-600 px-6 py-3 rounded-xl font-bold hover:scale-105 transition"
      >
        {loading
          ? "Analyzing..."
          : "Generate Recommendations"}
      </button>

      {recommendation && (

        <div className="mt-6 bg-slate-800 rounded-xl p-5">

          <pre className="whitespace-pre-wrap text-gray-200 leading-7">
            {recommendation}
          </pre>

        </div>

      )}

    </div>
  );
}