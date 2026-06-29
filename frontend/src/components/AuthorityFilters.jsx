import { useState } from "react";

export default function AuthorityFilters({ onFilterChange }) {
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const handleStatus = (value) => {
    setStatus(value);

    onFilterChange({
      status: value,
      priority,
    });
  };

  const handlePriority = (value) => {
    setPriority(value);

    onFilterChange({
      status,
      priority: value,
    });
  };

  return (
    <div className="bg-[#1E293B] rounded-xl p-5 shadow-lg mb-6">
      <h2 className="text-2xl font-bold text-white mb-4">
        🔍 Filter Reports
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <div>
          <label className="block text-gray-300 mb-2">
            Status
          </label>

          <select
            value={status}
            onChange={(e) => handleStatus(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-700 text-white"
          >
            <option>All</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-300 mb-2">
            Priority
          </label>

          <select
            value={priority}
            onChange={(e) => handlePriority(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-700 text-white"
          >
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Urgent</option>
          </select>
        </div>

      </div>
    </div>
  );
}