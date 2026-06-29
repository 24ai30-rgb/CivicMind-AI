import { useState } from "react";
import { GoogleGenAI } from "@google/genai";

export default function AIChatbot() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY,
      });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
You are CivicMind AI.

You help citizens regarding civic complaints.

You answer questions related to:

- Roads
- Garbage
- Water Leakage
- Electricity
- Street Lights
- Traffic
- Complaint Status
- Government Departments

Keep answers short, friendly and practical.

Citizen Question:
${question}
`,
      });

      setAnswer(response.text);
    } catch (err) {
      console.error(err);
      setAnswer("Unable to contact AI.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#1E293B] rounded-2xl shadow-xl p-6">

      <h2 className="text-3xl font-bold mb-6">
        🤖 CivicMind AI Chatbot
      </h2>

      <textarea
        rows={4}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask anything about civic complaints..."
        className="w-full p-4 rounded-xl bg-slate-700 text-white outline-none"
      />

      <button
        onClick={askAI}
        disabled={loading}
        className="mt-4 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-xl font-bold hover:scale-105 transition"
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      {answer && (
        <div className="mt-6 bg-slate-800 rounded-xl p-5">

          <h3 className="text-xl font-bold text-cyan-400 mb-3">
            AI Response
          </h3>

          <p className="whitespace-pre-wrap text-gray-200">
            {answer}
          </p>

        </div>
      )}

    </div>
  );
}