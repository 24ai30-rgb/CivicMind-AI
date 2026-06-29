import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import AIChatbot from "../../components/AIChatbot";

export default function ChatbotPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#16213E] to-[#020617] text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8">

          <div className="mb-8">

            <h1 className="text-4xl font-bold">
              🤖 CivicMind AI Chatbot
            </h1>

            <p className="text-gray-400 mt-2">
              Ask questions about civic complaints, departments,
              complaint tracking, road issues, water leakage,
              garbage collection, traffic management and more.
            </p>

          </div>

          <AIChatbot />

        </main>

      </div>

    </div>
  );
}