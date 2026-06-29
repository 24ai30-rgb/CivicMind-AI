import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaChartBar,
  FaRobot,
  FaMapMarkerAlt,
  FaUserShield,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { logoutUser } from "../services/authService";
import toast from "react-hot-toast";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success("Logged Out Successfully");
      navigate("/login");
    } catch (err) {
      toast.error("Logout Failed");
    }
  };

  const menuItems = [
    {
      title: "Citizen Dashboard",
      icon: <FaHome />,
      path: "/citizen",
    },
    {
      title: "Analytics",
      icon: <FaChartBar />,
      path: "/analytics",
    },
    {
      title: "AI Chatbot",
      icon: <FaRobot />,
      path: "/chatbot",
    },
    {
      title: "Track Complaint",
      icon: <FaMapMarkerAlt />,
      path: "/tracking",
    },
    {
      title: "Authority Dashboard",
      icon: <FaUserShield />,
      path: "/authority",
    },
  ];

  return (
    <div className="h-full flex flex-col">

      {/* Logo */}

      <div className="p-6 border-b border-slate-700">

        <h1 className="text-3xl font-bold text-cyan-400">
          🚀 CivicMind AI
        </h1>

        <p className="text-slate-400 mt-2 text-sm">
          Smart Public Issue Resolution Platform
        </p>

      </div>

      {/* Menu */}

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">

        {menuItems.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-cyan-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>{item.icon}</span>

            <span>{item.title}</span>

          </NavLink>

        ))}

      </nav>

      {/* Footer */}

      <div className="border-t border-slate-700 p-4 space-y-2">

        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800">

          <FaCog />

          Settings

        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700"
        >

          <FaSignOutAlt />

          Logout

        </button>

      </div>

    </div>
  );
}