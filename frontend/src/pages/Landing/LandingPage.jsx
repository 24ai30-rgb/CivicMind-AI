import { useNavigate } from "react-router-dom";
import { FaRocket } from "react-icons/fa";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#08111F] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          CivicMind AI
          <FaRocket className="text-pink-500" />
        </h1>

        <button
          onClick={() => navigate("/login")}
          className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 duration-300"
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <div className="grid lg:grid-cols-2 items-center px-10 lg:px-20 py-16 gap-12">

        {/* Left */}
        <div>
          <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
            AI Powered
            <br />
            Civic Complaint
            <br />
            Portal
          </h1>

          <p className="mt-8 text-xl text-gray-300 leading-9">
            Report potholes, garbage, water leakage,
            broken street lights and other civic problems
            using AI. Authorities receive categorized
            complaints with smart priority.
          </p>

          <div className="mt-10 flex gap-5">

            <button
              onClick={() => navigate("/login")}
              className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:scale-105 duration-300"
            >
              Get Started
            </button>

            <button
              className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black duration-300"
            >
              Learn More
            </button>

          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center">

          <div className="relative">

            <div className="w-[420px] h-[420px] rounded-3xl bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 shadow-[0_0_80px_rgba(124,58,237,0.5)] flex items-center justify-center">

              <div className="w-[320px] h-[320px] rounded-3xl bg-[#08111F] flex flex-col justify-center items-center">

                <div className="text-8xl mb-6">
                  🚀
                </div>

                <h2 className="text-3xl font-bold">
                  CivicMind AI
                </h2>

                <p className="text-gray-400 mt-4 text-center px-8">
                  Smart AI for Faster Public Issue Resolution
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}