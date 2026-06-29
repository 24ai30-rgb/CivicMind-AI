import { useState, useEffect } from "react";
import {
  FaCamera,
  FaMapMarkerAlt,
  FaRobot,
  FaPaperPlane,
} from "react-icons/fa";

import { useAI } from "../context/AIContext";
import { saveReport } from "../services/reportService";
import toast from "react-hot-toast";

export default function ReportForm() {
  const { aiData } = useAI();

  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Road");
  const [priority, setPriority] = useState("Medium");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");

  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

  useEffect(() => {
    if (!aiData) return;

    if (aiData.category) {
      const cat = aiData.category.toLowerCase();

      if (cat.includes("traffic") || cat.includes("road"))
        setCategory("Road");
      else if (cat.includes("water"))
        setCategory("Water");
      else if (cat.includes("electric"))
        setCategory("Electricity");
      else if (cat.includes("garbage"))
        setCategory("Garbage");
      else if (cat.includes("drain"))
        setCategory("Drainage");
    }

    if (aiData.priority) {
      const p = aiData.priority.toLowerCase();

      if (p.includes("high") || p.includes("urgent"))
        setPriority("High");
      else if (p.includes("medium"))
        setPriority("Medium");
      else
        setPriority("Low");
    }

    setDepartment(aiData.department || "");

    setTitle(`${aiData.category || "Civic"} Issue`);

    setDescription(
`${aiData.suggestion || ""}

Severity: ${aiData.severity || ""}

Estimated Resolution:
${aiData.estimated_resolution || ""}`
    );

  }, [aiData]);

  const getLocation = () => {

    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(

      (position) => {

        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);

        toast.success("Location Captured!");

      },

      () => {

        toast.error("Unable to fetch location.");

      }

    );

  };

  const submitReport = async () => {

    if (!email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    try {

      const reportId = await saveReport({

        title,
        email,
        category,
        priority,
        department,
        description,

        severity: aiData?.severity || "",

        estimated_resolution:
          aiData?.estimated_resolution || "",

        suggestion:
          aiData?.suggestion || "",

        latitude,
        longitude,

      });

      toast.success(
        `Report Submitted!\nReport ID: ${reportId}`
      );

      setTitle("");
      setEmail("");
      setDescription("");
      setDepartment("");
      setLatitude(null);
      setLongitude(null);

    } catch (err) {

      console.log(err);

      toast.error("Submission Failed");

    }

  };  return (

    <div className="bg-[#1E293B] rounded-2xl shadow-xl p-6">

      <h2 className="text-3xl font-bold mb-6">
        📝 Report New Issue
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Issue Title"
          className="w-full p-4 rounded-xl bg-[#334155] border border-slate-600 text-white"
        />

        {/* Email */}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Your Email"
          className="w-full p-4 rounded-xl bg-[#334155] border border-slate-600 text-white"
        />

        <div className="grid grid-cols-2 gap-4">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-4 rounded-xl bg-[#334155] border border-slate-600 text-white"
          >
            <option>Road</option>
            <option>Water</option>
            <option>Electricity</option>
            <option>Garbage</option>
            <option>Drainage</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="p-4 rounded-xl bg-[#334155] border border-slate-600 text-white"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

        </div>

        <input
          type="text"
          value={department}
          readOnly
          placeholder="Department"
          className="w-full p-4 rounded-xl bg-slate-700 border border-slate-600 text-green-300"
        />

        <textarea
          rows={6}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-4 rounded-xl bg-[#334155] border border-slate-600 text-white resize-none"
        />

        {/* Location */}

        <div className="bg-slate-800 rounded-xl p-4">

          <h3 className="font-bold mb-2">
            📍 Current Location
          </h3>

          {latitude ? (
            <>
              <p>
                <strong>Latitude:</strong> {latitude}
              </p>

              <p>
                <strong>Longitude:</strong> {longitude}
              </p>
            </>
          ) : (
            <p>No Location Selected</p>
          )}

        </div>

        <div className="grid grid-cols-3 gap-3">

          <button
            type="button"
            className="bg-slate-700 hover:bg-slate-600 rounded-xl p-3 flex justify-center items-center gap-2"
          >
            <FaCamera />
            Upload
          </button>

          <button
            type="button"
            onClick={getLocation}
            className="bg-green-600 hover:bg-green-700 rounded-xl p-3 flex justify-center items-center gap-2"
          >
            <FaMapMarkerAlt />
            Location
          </button>

          <button
            type="button"
            className="bg-purple-600 hover:bg-purple-700 rounded-xl p-3 flex justify-center items-center gap-2"
          >
            <FaRobot />
            AI Ready
          </button>

        </div>

        <button
          type="button"
          onClick={submitReport}
          className="w-full mt-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-[1.02] transition rounded-xl p-4 text-lg font-bold flex justify-center items-center gap-3"
        >
          <FaPaperPlane />
          Submit Report
        </button>

      </div>

    </div>

  );
}