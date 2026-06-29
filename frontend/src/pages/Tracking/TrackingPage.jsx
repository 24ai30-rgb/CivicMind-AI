import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import TrackComplaint from "../../components/TrackComplaint";

export default function TrackingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#16213E] to-[#020617] text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8">

          <div className="mb-8">

            <h1 className="text-4xl font-bold">
              🔍 Complaint Tracking
            </h1>

            <p className="text-gray-400 mt-2">
              Enter your Report ID to check the latest complaint status,
              department assignment, priority, AI suggestion and estimated
              resolution time.
            </p>

          </div>

          <TrackComplaint />

        </main>

      </div>

    </div>
  );
}