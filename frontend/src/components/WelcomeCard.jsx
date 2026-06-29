import { FaClipboardCheck, FaMapMarkedAlt } from "react-icons/fa";
import { MdAnalytics } from "react-icons/md";

export default function WelcomeCard() {
  return (
    <div className="bg-gradient-to-r from-cyan-600 via-blue-700 to-indigo-700 rounded-2xl shadow-2xl p-8 border border-cyan-400/20">

      <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

        {/* Left */}

        <div>

          <h2 className="text-4xl font-bold text-white">
            CivicMind AI Dashboard 🚀
          </h2>

          <p className="text-cyan-100 mt-3 text-lg">
            Manage complaints, monitor reports and resolve public issues
            efficiently with AI-powered analytics.
          </p>

        </div>

        {/* Right */}

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 flex flex-col items-center hover:scale-105 transition">

            <FaClipboardCheck className="text-4xl text-white mb-2" />

            <span className="text-sm text-white">
              Smart Reports
            </span>

          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 flex flex-col items-center hover:scale-105 transition">

            <FaMapMarkedAlt className="text-4xl text-white mb-2" />

            <span className="text-sm text-white">
              Live Tracking
            </span>

          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 flex flex-col items-center hover:scale-105 transition">

            <MdAnalytics className="text-4xl text-white mb-2" />

            <span className="text-sm text-white">
              AI Analytics
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}