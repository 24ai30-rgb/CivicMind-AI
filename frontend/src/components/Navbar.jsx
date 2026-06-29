import {
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { logoutUser } from "../services/authService";

export default function Navbar() {
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleLogout = async () => {
    try {
      await logoutUser();

      toast.success("Logged Out Successfully");

      navigate("/login");

    } catch (error) {

      toast.error("Logout Failed");

    }
  };

  return (
    <header className="bg-slate-900/80 backdrop-blur-lg border border-slate-700 rounded-2xl shadow-xl px-8 py-5 mb-8">

      <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

        {/* Left */}

        <div>

          <h1 className="text-3xl font-bold text-white">
            Citizen Dashboard
          </h1>

          <p className="text-slate-400 mt-1">
            AI Powered Smart Complaint Management System
          </p>

        </div>

        {/* Right */}

        <div className="flex items-center gap-5">

          <div className="text-right">

            <p className="text-white font-semibold">
              {today}
            </p>

            <p className="text-slate-400 text-sm">
              Welcome Back 👋
            </p>

          </div>

          <button className="w-11 h-11 rounded-full bg-slate-800 hover:bg-cyan-600 transition-all duration-300 flex items-center justify-center">

            <FaBell className="text-lg text-white" />

          </button>

          <button className="w-12 h-12 rounded-full bg-slate-800 hover:bg-cyan-600 transition-all duration-300 flex items-center justify-center">

            <FaUserCircle className="text-2xl text-white" />

          </button>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 transition-all duration-300 px-5 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-lg"
          >

            <FaSignOutAlt />

            Logout

          </button>

        </div>

      </div>

    </header>
  );
}