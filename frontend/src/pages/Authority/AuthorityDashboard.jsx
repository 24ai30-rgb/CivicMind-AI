import { useState } from "react";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

import AuthorityStats from "../../components/AuthorityStats";
import AuthorityFilters from "../../components/AuthorityFilters";
import AuthorityReports from "../../components/AuthorityReports";

export default function AuthorityDashboard() {
  const [filters, setFilters] = useState({
    status: "All",
    priority: "All",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#16213E] to-[#020617] text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-8">

          <h1 className="text-4xl font-bold mb-8">
            🏛 Authority Dashboard
          </h1>

          {/* Statistics */}
          <AuthorityStats />

          {/* Filters */}
          <AuthorityFilters
            onFilterChange={setFilters}
          />

          {/* Reports */}
          <AuthorityReports
            filters={filters}
          />

        </main>

      </div>

    </div>
  );
}